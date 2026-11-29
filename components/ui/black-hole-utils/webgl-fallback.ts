/**
 * WebGL2 stand-in for the vgpu black hole. Same geodesic disk, Doppler beaming,
 * lensed starfield, photon ring, and an HDR bloom chain when half-float targets exist.
 * Used only when WebGPU init fails, before the canvas context is claimed.
 */

const STILL_TIME = 2.4;
const STILL_POINTER: readonly [number, number] = [0, 0.05];
const MAX_EDGE = 640;

const VERT = `#version 300 es
out vec2 vUv;
void main() {
  vec2 positions[3] = vec2[3](
    vec2(-1.0, -1.0),
    vec2(3.0, -1.0),
    vec2(-1.0, 3.0)
  );
  vec2 pos = positions[gl_VertexID];
  gl_Position = vec4(pos, 0.0, 1.0);
  vUv = pos * 0.5 + 0.5;
}
`;

const SCENE = `#version 300 es
precision highp float;

in vec2 vUv;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uTime;
uniform float uHdr;
out vec4 fragColor;

const float PI = 3.14159265359;
const float HORIZON = 1.0;
const float ISCO = 3.0;
const float DISK_OUTER = 9.5;

float hash21(vec2 p) {
  vec2 q = fract(p * vec2(123.34, 456.21));
  q += vec2(dot(q, q + vec2(45.32)));
  return fract(q.x * q.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p0) {
  vec2 p = p0;
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amplitude * noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p;
    amplitude *= 0.5;
  }
  return value;
}

vec3 geodesicAcceleration(vec3 position, vec3 velocity) {
  float r2 = dot(position, position);
  vec3 angularMomentum = cross(position, velocity);
  float h2 = dot(angularMomentum, angularMomentum);
  return -1.5 * h2 * position / (r2 * r2 * sqrt(r2));
}

vec3 starField(vec3 direction) {
  vec3 d = normalize(direction);
  vec2 spherical = vec2(atan(d.z, d.x) / (2.0 * PI), asin(clamp(d.y, -1.0, 1.0)) / PI);
  vec2 grid = spherical * vec2(720.0, 360.0);
  vec2 cell = floor(grid);
  vec2 local = fract(grid) - 0.5;
  float seed = hash21(cell);
  float radius = mix(0.02, 0.07, seed * seed);
  float point = smoothstep(radius, 0.0, length(local)) * step(0.986, seed);
  float glow = smoothstep(radius * 4.0, 0.0, length(local)) * step(0.997, seed) * 0.35;
  float temperature = hash21(cell + vec2(17.0, 29.0));
  vec3 tint = mix(vec3(0.48, 0.65, 1.0), vec3(1.0, 0.72, 0.42), temperature);
  return tint * (point * (2.4 + seed * 4.0) + glow * 1.6);
}

vec4 volumeSample(vec3 point, vec3 rayVelocity) {
  float radius = length(point.xz);
  float height = abs(point.y);
  if (radius <= ISCO || radius >= DISK_OUTER || height > 0.42) return vec4(0.0);

  float omega = 0.42 / pow(radius, 1.5);
  float swirl = 2.2 * log(radius);
  float ang = uTime * omega + swirl;
  float c = cos(ang);
  float s = sin(ang);
  vec2 rc = vec2(c * point.x - s * point.z, s * point.x + c * point.z);
  float broad = fbm(rc * 0.9 + vec2(0.0, uTime * 0.02));
  float detail = fbm(rc * 2.6 + broad * 1.5);
  float rings = 0.5 + 0.5 * sin(radius * 8.5 + broad * 6.0);
  float clumps = smoothstep(0.26, 0.84, broad * 0.72 + detail * 0.46 + rings * 0.22);

  float thickness = mix(0.05, 0.24, smoothstep(ISCO, DISK_OUTER, radius));
  float vertical = exp(-pow(height / thickness, 2.0) * 3.4);
  float innerFade = smoothstep(ISCO, ISCO + 0.45, radius);
  float outerFade = 1.0 - smoothstep(DISK_OUTER - 2.4, DISK_OUTER, radius);
  float radial = (DISK_OUTER - radius) / (DISK_OUTER - ISCO);
  float radialFalloff = pow(max(radial, 0.0), 0.36);
  float density = vertical * innerFade * outerFade * radialFalloff * clumps;

  float heat = pow(max(radial, 0.0), 1.35);
  vec3 thermal = mix(vec3(0.55, 0.14, 0.03), vec3(1.0, 0.55, 0.16), smoothstep(0.05, 0.55, heat));
  thermal = mix(thermal, vec3(1.0, 0.94, 0.82), pow(heat, 2.4));

  vec3 tangent = normalize(vec3(-point.z, 0.0, point.x));
  float orbitalSpeed = min(0.64, 0.94 / sqrt(max(radius - HORIZON, 0.25)));
  float towardObserver = dot(tangent, -normalize(rayVelocity));
  float doppler = pow(clamp(1.0 / (1.0 - orbitalSpeed * towardObserver), 0.72, 1.55), 1.5);
  float gravitationalRedshift = sqrt(max(1.0 - HORIZON / radius, 0.0));
  vec3 emission = thermal * density * doppler * gravitationalRedshift * 9.5;
  return vec4(emission, density * 2.1);
}

vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 screen = (vUv * 2.0 - 1.0) * vec2(aspect, 1.0);

  float yaw = uPointer.x;
  float pitch = clamp(uPointer.y, -1.319, 1.319);
  float orbitRadius = 21.0;
  vec3 cameraPosition = vec3(
    sin(yaw) * cos(pitch) * orbitRadius,
    sin(pitch) * orbitRadius,
    cos(yaw) * cos(pitch) * orbitRadius
  );
  vec3 forward = normalize(-cameraPosition);
  vec3 right = normalize(cross(forward, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, forward);

  vec3 position = cameraPosition;
  vec3 velocity = normalize(forward * 1.72 + right * screen.x + up * screen.y);
  vec3 accumulated = vec3(0.0);
  float transmittance = 1.0;
  bool escaped = false;
  float closest = 1e9;

  for (int stepIndex = 0; stepIndex < 96; stepIndex++) {
    float radius = length(position);
    closest = min(closest, radius);
    if (radius < HORIZON * 1.015) break;
    if (radius > 24.0 && stepIndex > 24 && dot(position, velocity) > 0.0) {
      escaped = true;
      break;
    }

    float stepSize = clamp((radius - HORIZON) * 0.08, 0.02, 0.28);
    float rxz = length(position.xz);
    if (rxz > ISCO - 0.6 && rxz < DISK_OUTER + 0.6) {
      float slab = mix(0.05, 0.24, smoothstep(ISCO, DISK_OUTER, rxz));
      float vy = max(abs(velocity.y), 0.001);
      float band = slab * 3.0;
      float ay = abs(position.y);
      if (ay < band) stepSize = min(stepSize, (slab * 0.45) / vy);
      else if (position.y * velocity.y < 0.0) stepSize = min(stepSize, (ay - band) / vy);
      stepSize = max(stepSize, 0.006);
    }

    vec3 previousPosition = position;
    vec3 acceleration0 = geodesicAcceleration(position, velocity);
    velocity += acceleration0 * (0.5 * stepSize);
    position += velocity * stepSize;
    vec3 acceleration1 = geodesicAcceleration(position, velocity);
    velocity += acceleration1 * (0.5 * stepSize);
    velocity = normalize(velocity);

    vec3 samplePoint = mix(previousPosition, position, 0.5);
    vec4 volume = volumeSample(samplePoint, velocity);
    if (volume.a > 0.0001 && transmittance > 0.008) {
      float opticalDepth = volume.a * stepSize;
      float absorbed = 1.0 - exp(-opticalDepth);
      accumulated += volume.rgb * transmittance * absorbed / max(volume.a, 0.001);
      transmittance *= exp(-opticalDepth);
    }
  }

  if (escaped) accumulated += starField(velocity) * transmittance;

  float photon = exp(-pow((closest - 1.5) / 0.045, 2.0));
  if (closest > HORIZON * 1.02 && closest < 2.15) {
    accumulated += vec3(1.0, 0.78, 0.42) * photon * 0.42 * transmittance;
  }

  vec3 color = accumulated;
  if (uHdr < 0.5) {
    color *= 1.15;
    color = aces(color);
    vec2 centered = vUv - vec2(0.5);
    float vignette = 1.0 - smoothstep(0.55, 1.15, length(centered) * 1.6);
    color *= mix(0.72, 1.0, vignette);
    color = pow(max(color, 0.0), vec3(1.0 / 2.2));
  }
  fragColor = vec4(color, 1.0);
}
`;

const BRIGHT = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uSrc;
out vec4 fragColor;
void main() {
  vec3 color = texture(uSrc, vUv).rgb;
  float luminance = dot(color, vec3(0.2126, 0.7152, 0.0722));
  float knee = 0.6;
  float soft = clamp((luminance - 1.0 + knee) / (2.0 * knee), 0.0, 1.0);
  float contribution = max(soft * soft * knee, luminance - 1.0);
  float weight = contribution / max(luminance, 0.0001);
  fragColor = vec4(color * weight, 1.0);
}
`;

const BLUR = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uSrc;
uniform vec2 uTexelSize;
uniform vec2 uDirection;
uniform float uRadius;
out vec4 fragColor;
void main() {
  vec2 stride = uTexelSize * uDirection * uRadius;
  vec3 result = texture(uSrc, vUv).rgb * 0.227027;
  result += texture(uSrc, vUv + stride).rgb * 0.1945946;
  result += texture(uSrc, vUv - stride).rgb * 0.1945946;
  result += texture(uSrc, vUv + stride * 2.0).rgb * 0.1216216;
  result += texture(uSrc, vUv - stride * 2.0).rgb * 0.1216216;
  result += texture(uSrc, vUv + stride * 3.0).rgb * 0.054054;
  result += texture(uSrc, vUv - stride * 3.0).rgb * 0.054054;
  result += texture(uSrc, vUv + stride * 4.0).rgb * 0.016216;
  result += texture(uSrc, vUv - stride * 4.0).rgb * 0.016216;
  fragColor = vec4(result, 1.0);
}
`;

const COMPOSITE = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uScene;
uniform sampler2D uBloom;
out vec4 fragColor;

vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

void main() {
  vec3 color = texture(uScene, vUv).rgb + texture(uBloom, vUv).rgb * 0.9;
  color *= 1.15;
  color = aces(color);
  vec2 centered = vUv - vec2(0.5);
  float vignette = 1.0 - smoothstep(0.55, 1.15, length(centered) * 1.6);
  color *= mix(0.72, 1.0, vignette);
  color = pow(max(color, 0.0), vec3(1.0 / 2.2));
  fragColor = vec4(color, 1.0);
}
`;

const BLUR_PASSES = [
  { direction: [1, 0] as const, radius: 1 },
  { direction: [0, 1] as const, radius: 1 },
  { direction: [1, 0] as const, radius: 2.4 },
  { direction: [0, 1] as const, radius: 2.4 },
];

type Target = {
  texture: WebGLTexture;
  framebuffer: WebGLFramebuffer;
  width: number;
  height: number;
};

type Orbit = readonly [number, number];

export function createWebGLBlackHole(canvas: HTMLCanvasElement): {
  dispose: () => void;
} {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "high-performance",
    premultipliedAlpha: false,
    preserveDrawingBuffer: true,
  });
  if (!gl) throw new Error("WebGL2 unavailable");

  const hdr = canRenderHalfFloat(gl);
  const sceneProgram = link(gl, VERT, SCENE);
  const brightProgram = hdr ? link(gl, VERT, BRIGHT) : null;
  const blurProgram = hdr ? link(gl, VERT, BLUR) : null;
  const compositeProgram = hdr ? link(gl, VERT, COMPOSITE) : null;

  const sceneResolution = uniform(gl, sceneProgram, "uResolution");
  const scenePointer = uniform(gl, sceneProgram, "uPointer");
  const sceneTime = uniform(gl, sceneProgram, "uTime");
  const sceneHdr = uniform(gl, sceneProgram, "uHdr");
  const brightSrc = brightProgram ? uniform(gl, brightProgram, "uSrc") : null;
  const blurSrc = blurProgram ? uniform(gl, blurProgram, "uSrc") : null;
  const blurTexel = blurProgram ? uniform(gl, blurProgram, "uTexelSize") : null;
  const blurDirection = blurProgram ? uniform(gl, blurProgram, "uDirection") : null;
  const blurRadius = blurProgram ? uniform(gl, blurProgram, "uRadius") : null;
  const compositeScene = compositeProgram
    ? uniform(gl, compositeProgram, "uScene")
    : null;
  const compositeBloom = compositeProgram
    ? uniform(gl, compositeProgram, "uBloom")
    : null;

  let disposed = false;
  let frame = 0;
  let sceneTarget: Target | undefined;
  let bloomA: Target | undefined;
  let bloomB: Target | undefined;
  let bufferWidth = 0;
  let bufferHeight = 0;
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reduceMotion = motionQuery.matches;
  const orbit = installOrbit(canvas);
  const started = performance.now();

  const destroyTarget = (target: Target | undefined) => {
    if (!target) return;
    gl.deleteFramebuffer(target.framebuffer);
    gl.deleteTexture(target.texture);
  };

  const allocate = (width: number, height: number) => {
    if (
      !hdr ||
      (sceneTarget && sceneTarget.width === width && sceneTarget.height === height)
    ) {
      return;
    }
    destroyTarget(sceneTarget);
    destroyTarget(bloomA);
    destroyTarget(bloomB);
    const bloomHeight = Math.min(360, height);
    const bloomWidth = Math.max(1, Math.round((bloomHeight * width) / height));
    sceneTarget = makeTarget(gl, width, height);
    bloomA = makeTarget(gl, bloomWidth, bloomHeight);
    bloomB = makeTarget(gl, bloomWidth, bloomHeight);
  };

  const render = (now: number) => {
    if (disposed) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;

    let width = Math.max(1, Math.floor(rect.width));
    let height = Math.max(1, Math.floor(rect.height));
    const edge = Math.max(width, height);
    if (edge > MAX_EDGE) {
      const scale = MAX_EDGE / edge;
      width = Math.max(1, Math.floor(width * scale));
      height = Math.max(1, Math.floor(height * scale));
    }

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    if (width !== bufferWidth || height !== bufferHeight) {
      bufferWidth = width;
      bufferHeight = height;
      allocate(width, height);
    }

    const pointer: Orbit = reduceMotion ? STILL_POINTER : orbit.update();
    const time = reduceMotion ? STILL_TIME : (now - started) / 1000;
    gl.disable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);
    gl.useProgram(sceneProgram);
    gl.uniform2f(sceneResolution, width, height);
    gl.uniform2f(scenePointer, pointer[0], pointer[1]);
    gl.uniform1f(sceneTime, time);

    if (
      !hdr ||
      !sceneTarget ||
      !bloomA ||
      !bloomB ||
      !brightProgram ||
      !blurProgram ||
      !compositeProgram
    ) {
      gl.uniform1f(sceneHdr, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, width, height);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return;
    }

    gl.uniform1f(sceneHdr, 1);
    drawTo(gl, sceneTarget, sceneProgram);

    gl.useProgram(brightProgram);
    gl.uniform1i(brightSrc, 0);
    bind(gl, 0, sceneTarget.texture);
    drawTo(gl, bloomA, brightProgram);

    const blooms = [bloomA, bloomB];
    BLUR_PASSES.forEach((pass, index) => {
      const source = blooms[index % 2];
      const dest = blooms[(index + 1) % 2];
      if (!source || !dest || !blurTexel || !blurDirection || !blurRadius || !blurSrc)
        return;
      gl.useProgram(blurProgram);
      gl.uniform1i(blurSrc, 0);
      gl.uniform2f(blurTexel, 1 / source.width, 1 / source.height);
      gl.uniform2f(blurDirection, pass.direction[0], pass.direction[1]);
      gl.uniform1f(blurRadius, pass.radius);
      bind(gl, 0, source.texture);
      drawTo(gl, dest, blurProgram);
    });

    gl.useProgram(compositeProgram);
    gl.uniform1i(compositeScene, 0);
    gl.uniform1i(compositeBloom, 1);
    bind(gl, 0, sceneTarget.texture);
    bind(gl, 1, bloomA.texture);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, width, height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const tick = (now: number) => {
    frame = 0;
    if (disposed) return;
    render(now);
    if (!reduceMotion) frame = requestAnimationFrame(tick);
  };

  const kick = () => {
    if (disposed) return;
    if (reduceMotion) {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      render(performance.now());
      return;
    }
    if (!frame) frame = requestAnimationFrame(tick);
  };

  const onMotion = () => {
    reduceMotion = motionQuery.matches;
    kick();
  };

  motionQuery.addEventListener("change", onMotion);
  const observer =
    typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(kick);
  observer?.observe(canvas);
  kick();

  return {
    dispose() {
      if (disposed) return;
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
      observer?.disconnect();
      motionQuery.removeEventListener("change", onMotion);
      orbit.dispose();
      destroyTarget(sceneTarget);
      destroyTarget(bloomA);
      destroyTarget(bloomB);
      gl.deleteProgram(sceneProgram);
      if (brightProgram) gl.deleteProgram(brightProgram);
      if (blurProgram) gl.deleteProgram(blurProgram);
      if (compositeProgram) gl.deleteProgram(compositeProgram);
    },
  };
}

function drawTo(gl: WebGL2RenderingContext, target: Target, program: WebGLProgram) {
  gl.useProgram(program);
  gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer);
  gl.viewport(0, 0, target.width, target.height);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}

function bind(gl: WebGL2RenderingContext, unit: number, texture: WebGLTexture) {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, texture);
}

function canRenderHalfFloat(gl: WebGL2RenderingContext): boolean {
  if (!gl.getExtension("EXT_color_buffer_float")) return false;
  let target: Target | undefined;
  try {
    target = makeTarget(gl, 4, 4);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer);
    return gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  } catch {
    return false;
  } finally {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    if (target) {
      gl.deleteFramebuffer(target.framebuffer);
      gl.deleteTexture(target.texture);
    }
  }
}

function makeTarget(gl: WebGL2RenderingContext, width: number, height: number): Target {
  const texture = gl.createTexture();
  const framebuffer = gl.createFramebuffer();
  if (!texture || !framebuffer) throw new Error("WebGL target unavailable");
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA16F,
    width,
    height,
    0,
    gl.RGBA,
    gl.HALF_FLOAT,
    null,
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  gl.framebufferTexture2D(
    gl.FRAMEBUFFER,
    gl.COLOR_ATTACHMENT0,
    gl.TEXTURE_2D,
    texture,
    0,
  );
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { texture, framebuffer, width, height };
}

function link(
  gl: WebGL2RenderingContext,
  vertexSource: string,
  fragmentSource: string,
) {
  const program = gl.createProgram();
  if (!program) throw new Error("WebGL program unavailable");
  const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(program) ?? "link failed";
    gl.deleteProgram(program);
    throw new Error(log);
  }
  return program;
}

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("WebGL shader unavailable");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader) ?? "compile failed";
    gl.deleteShader(shader);
    throw new Error(log);
  }
  return shader;
}

function uniform(gl: WebGL2RenderingContext, program: WebGLProgram, name: string) {
  const location = gl.getUniformLocation(program, name);
  if (!location) throw new Error(`Missing uniform ${name}`);
  return location;
}

function installOrbit(canvas: HTMLCanvasElement) {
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
    if (canvas.hasPointerCapture?.(event.pointerId))
      canvas.releasePointerCapture(event.pointerId);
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
      canvas.style.touchAction = previousTouchAction;
    },
  };
}
