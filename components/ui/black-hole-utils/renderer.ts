import {
  clock,
  frame,
  frameLoop,
  surface,
  type Clock,
  type Frame,
  type FrameLoopHandle,
  type Gpu,
  type Surface,
} from "vgpu";

import { createWebGLBlackHole } from "./webgl-fallback";
import {
  createEffects,
  createTargets,
  destroyTargets,
  prewarm,
  renderChain,
  setBindings,
  type Orbit,
} from "./pipeline";
import { cappedBackingStore } from "./resolution";

interface RendererOptions {
  canvas: HTMLCanvasElement;
}

interface RenderSize {
  width: number;
  height: number;
}

const STILL_TIME = 2.4;
const STILL_POINTER: Orbit = [0, 0.05];

export function createRenderer(options: RendererOptions) {
  let disposed = false;
  let gpu: Gpu | undefined;
  let canvasSurface: Surface | undefined;
  let effects: ReturnType<typeof createEffects> | undefined;
  let targets: ReturnType<typeof createTargets> | undefined;
  let input: ReturnType<typeof installOrbitInput> | undefined;
  let observer: ResizeObserver | undefined;
  let resizeFrame = 0;
  let pendingSize: RenderSize | undefined;
  let lastDpr = typeof window === "undefined" ? 1 : window.devicePixelRatio;
  let loop: FrameLoopHandle | undefined;
  let webgl: { dispose: () => void } | undefined;
  let reduceMotion = false;
  let pageHidden =
    typeof document !== "undefined" && document.visibilityState === "hidden";
  let onVisibility: (() => void) | undefined;
  let motionQuery: MediaQueryList | undefined;
  let gpuClock: Clock | undefined;
  let lastPixels: readonly [number, number] | undefined;

  const paint = (currentFrame: Frame) => {
    if (disposed || !effects || !targets || !canvasSurface) return;
    const time = reduceMotion ? STILL_TIME : (gpuClock?.time ?? STILL_TIME);
    const pointer = reduceMotion || !input ? STILL_POINTER : input.update();
    effects.scene.set({ params: { pointer, time } });
    renderChain(currentFrame, effects, targets, canvasSurface);
  };

  const present = () => {
    if (disposed || !gpu || !effects || !targets || !canvasSurface) return;
    loop?.stop();
    loop = undefined;
    if (pageHidden) return;
    if (reduceMotion) {
      frame(gpu, paint);
      return;
    }
    loop = frameLoop(gpu, paint);
  };

  const onVisibilityChange = () => {
    pageHidden = document.visibilityState === "hidden";
    present();
  };

  const onMotionChange = () => {
    reduceMotion = motionQuery?.matches ?? false;
    present();
  };

  const applyResize = () => {
    resizeFrame = 0;
    const size = pendingSize;
    pendingSize = undefined;
    if (disposed || !size || !gpu || !effects || !targets || !canvasSurface) return;
    if (
      lastPixels &&
      lastPixels[0] === size.width &&
      lastPixels[1] === size.height &&
      canvasSurface.size[0] === size.width &&
      canvasSurface.size[1] === size.height
    ) {
      return;
    }

    try {
      const previousTargets = targets;
      const nextTargets = createTargets(gpu, [size.width, size.height]);

      try {
        setBindings(effects, nextTargets);
        canvasSurface.resize([size.width, size.height]);
      } catch (error) {
        destroyTargets(nextTargets);
        throw error;
      }

      targets = nextTargets;
      lastPixels = [size.width, size.height];
      destroyTargets(previousTargets);
      if (reduceMotion) present();
    } catch (error) {
      console.error("Black hole resize failed.", error);
      dispose();
    }
  };

  const resize = (size: RenderSize) => {
    if (disposed || size.width <= 0 || size.height <= 0) return;
    pendingSize = size;
    if (!resizeFrame) resizeFrame = requestAnimationFrame(applyResize);
  };

  const measure = () => {
    const rect = options.canvas.getBoundingClientRect();
    const [width, height] = cappedBackingStore(
      rect.width,
      rect.height,
      window.devicePixelRatio || 1,
    );
    resize({ width, height });
  };

  const onWindowResize = () => {
    if (window.devicePixelRatio === lastDpr) return;
    lastDpr = window.devicePixelRatio;
    measure();
  };

  const releaseVgpu = () => {
    if (resizeFrame) cancelAnimationFrame(resizeFrame);
    resizeFrame = 0;
    observer?.disconnect();
    observer = undefined;
    if (typeof window !== "undefined") {
      window.removeEventListener("resize", onWindowResize);
    }
    if (motionQuery) motionQuery.removeEventListener("change", onMotionChange);
    motionQuery = undefined;
    if (onVisibility) {
      document.removeEventListener("visibilitychange", onVisibility);
      onVisibility = undefined;
    }
    input?.dispose();
    input = undefined;
    loop?.stop();
    loop = undefined;
    gpuClock = undefined;
    gpu?.dispose();
    gpu = undefined;
    canvasSurface = undefined;
    effects = undefined;
    targets = undefined;
  };

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    webgl?.dispose();
    webgl = undefined;
    releaseVgpu();
  };

  const initialize = async () => {
    const { init } = await import("vgpu");
    if (disposed) return;

    const nextGpu = await init();
    if (disposed) {
      nextGpu.dispose();
      return;
    }

    gpu = nextGpu;
    const rect = options.canvas.getBoundingClientRect();
    const initialSize = cappedBackingStore(
      rect.width,
      rect.height,
      window.devicePixelRatio || 1,
    );
    canvasSurface = surface(gpu, options.canvas, {
      autoResize: false,
      dpr: 1,
      size: initialSize,
    });
    targets = createTargets(gpu, canvasSurface.size);
    lastPixels = [canvasSurface.size[0], canvasSurface.size[1]];
    effects = createEffects(gpu, targets);
    setBindings(effects, targets);
    await prewarm(effects, targets, canvasSurface);
    if (disposed) return;

    motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceMotion = motionQuery.matches;
    motionQuery.addEventListener("change", onMotionChange);
    onVisibility = onVisibilityChange;
    document.addEventListener("visibilitychange", onVisibility);

    input = installOrbitInput(options.canvas);
    observer =
      typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(measure);
    observer?.observe(options.canvas);
    window.addEventListener("resize", onWindowResize);
    measure();
    gpuClock = clock(nextGpu);
    present();
  };

  const ready = initialize().catch((error: unknown) => {
    if (disposed) return;
    releaseVgpu();
    try {
      webgl = createWebGLBlackHole(options.canvas);
    } catch (fallbackError) {
      console.error("Black hole WebGPU renderer failed.", error);
      console.error("Black hole WebGL fallback failed.", fallbackError);
    }
  });

  return { ready, resize, dispose };
}

function installOrbitInput(canvas: HTMLCanvasElement) {
  let yaw = 0;
  let pitch = 0.05;
  let targetYaw = 0;
  let targetPitch = 0.05;
  let activePointer: number | undefined;
  const previousTouchAction = canvas.style.touchAction;
  canvas.style.touchAction = "none";

  const down = (event: PointerEvent) => {
    if (!event.isPrimary || activePointer !== undefined) return;
    activePointer = event.pointerId;
    canvas.setPointerCapture?.(event.pointerId);
  };

  const move = (event: PointerEvent) => {
    if (
      !event.isPrimary ||
      (activePointer !== undefined && event.pointerId !== activePointer)
    ) {
      return;
    }

    const rect = canvas.getBoundingClientRect();
    const x = Math.max(
      0,
      Math.min(1, (event.clientX - rect.left) / Math.max(1, rect.width)),
    );
    const y = Math.max(
      0,
      Math.min(1, (event.clientY - rect.top) / Math.max(1, rect.height)),
    );
    targetYaw = (0.5 - x) * Math.PI * 1.4;
    targetPitch = Math.max(
      -Math.PI * 0.42,
      Math.min(Math.PI * 0.42, (y - 0.5) * Math.PI * 0.7),
    );
  };

  const end = (event: PointerEvent) => {
    if (event.pointerId !== activePointer) return;
    if (canvas.hasPointerCapture?.(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId);
    }
    activePointer = undefined;
  };

  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);

  return {
    update(): Orbit {
      yaw += (targetYaw - yaw) * 0.12;
      pitch += (targetPitch - pitch) * 0.12;
      return [yaw, pitch];
    },
    dispose() {
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", end);
      canvas.removeEventListener("pointercancel", end);
      if (activePointer !== undefined && canvas.hasPointerCapture?.(activePointer)) {
        canvas.releasePointerCapture(activePointer);
      }
      activePointer = undefined;
      canvas.style.touchAction = previousTouchAction;
    },
  };
}
