type Renderer = {
  ready: Promise<void>;
  dispose: () => void;
};

const VERT = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = uv * 2.0 - 1.0;
  p.x *= uRes.x / max(uRes.y, 1.0);
  float r = length(p);
  float ang = atan(p.y, p.x) + uTime * 0.15;
  vec2 bent = p * (0.55 + 0.22 / max(r, 0.05));
  float stars = step(0.996, hash(floor(bent * 90.0)));
  float disk = exp(-pow((r - 0.46) / 0.045, 2.0));
  disk += 0.35 * exp(-pow((r - 0.58) / 0.09, 2.0));
  float spin = 0.5 + 0.5 * sin(ang * 8.0 + uTime);
  vec3 fire = vec3(1.0, 0.22, 0.05) * disk * (0.55 + 0.45 * spin);
  float hole = smoothstep(0.16, 0.22, r);
  float glow = exp(-pow((r - 0.2) / 0.08, 2.0)) * 0.35;
  vec3 col = vec3(stars) * 0.85 * hole;
  col += fire * hole;
  col += vec3(0.45, 0.02, 0.0) * glow * hole;
  col *= smoothstep(1.4, 0.2, r);
  gl_FragColor = vec4(col, 1.0);
}
`;

export function createRenderer(options: { canvas: HTMLCanvasElement }): Renderer {
  const canvas = options.canvas;
  const gl = canvas.getContext("webgl", {
    antialias: false,
    alpha: false,
    powerPreference: "high-performance",
  });
  if (!gl) {
    return {
      ready: Promise.reject(new Error("WebGL unavailable")),
      dispose() {},
    };
  }

  const program = gl.createProgram();
  if (!program) {
    return { ready: Promise.reject(new Error("program")), dispose() {} };
  }
  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const aPos = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(program, "uRes");
  const uTime = gl.getUniformLocation(program, "uTime");

  let disposed = false;
  let frame = 0;
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const started = performance.now();

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.floor(rect.width * dpr));
    const h = Math.max(1, Math.floor(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  const draw = (now: number) => {
    if (disposed) return;
    resize();
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, reduce ? 0 : (now - started) / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    if (!reduce) frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);

  return {
    ready: Promise.resolve(),
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    },
  };
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}
