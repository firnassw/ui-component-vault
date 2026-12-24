// Sanggar Clay: throw a pot on a wheel. Drag its side in or out; the clay keeps its weight, so a wider pot
// gets shorter. Drawn with WebGL 2, measured by integrating the inside, and saved as a 3D model.
import { useEffect, useRef, useState, type PointerEvent } from "react";

export type PotShape = { radii: number[]; height: number };
export type SanggarClayProps = { initialShape?: string; onChange?: (shape: PotShape, millilitres: number) => void };

const TEXT = "'Atkinson Hyperlegible Next', 'Segoe UI', Arial, sans-serif";
const DISPLAY = "'Dela Gothic One', 'Arial Black', sans-serif";
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2A140C]";

const N = 48; // Points up the side of the pot. One unit is ten centimetres.
const TURN = 72;
const WALL = 0.07;
const TILT = 0.36;
const DISTANCE = 6.2;
const LENS = 2.9;

/** Radii at five heights, foot to rim, joined by a smooth curve. */
const SHAPES: Record<string, number[]> = {
  "Water jar": [0.52, 0.98, 1.12, 0.62, 0.72],
  Bowl: [0.42, 0.86, 1.14, 1.3, 1.4],
  Bottle: [0.62, 0.92, 0.7, 0.26, 0.34],
  Cylinder: [0.72, 0.72, 0.72, 0.72, 0.74],
};
const PARTS = ["Foot", "Belly", "Shoulder", "Neck", "Rim"];
const GLAZES = [
  { name: "No glaze", hex: "#A4502C" },
  { name: "Tosca", hex: "#2F9C8C" },
  { name: "Lime white", hex: "#EDF3EE" },
  { name: "Soga", hex: "#3A1B10" },
];
const CLAY = 0.86 * 1.9; // Average radius times height stays at this.

function curve(points: number[]) {
  return Array.from({ length: N }, (_, i) => {
    const at = (i / (N - 1)) * (points.length - 1);
    const k = Math.min(points.length - 2, Math.floor(at));
    const t = at - k;
    const [a, b, c, d] = [k - 1, k, k + 1, k + 2].map((j) => points[Math.min(points.length - 1, Math.max(0, j))]);
    return b + (t / 2) * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
  });
}
const settle = (radii: number[]): PotShape => ({ radii, height: Math.min(2.7, Math.max(0.7, CLAY / (radii.reduce((sum, r) => sum + r, 0) / N))) });
const holds = ({ radii, height }: PotShape) => radii.reduce((sum, r) => sum + Math.PI * Math.max(0, r - WALL) ** 2 * (height / N), 0) * 1000;

const VERTEX = `#version 300 es
layout(location=0) in vec3 at; uniform vec2 profile[${N}]; uniform float aspect; uniform float spin; uniform float lift;
out vec3 n; out vec3 p; out float turn; out float inside;
void main(){
  int i = int(at.y); vec2 here = profile[i];
  vec2 slope = profile[min(i + 1, ${N - 1})] - profile[max(i - 1, 0)];
  float r = here.x - at.z * ${WALL.toFixed(2)};
  p = vec3(cos(at.x) * r, here.y, sin(at.x) * r);
  vec2 out2 = normalize(vec2(slope.y, -slope.x) + 1e-5);
  n = vec3(cos(at.x) * out2.x, out2.y, sin(at.x) * out2.x) * (at.z > .5 ? -1. : 1.);
  turn = at.x + spin; inside = at.z;
  float c = cos(${TILT.toFixed(2)}), s = sin(${TILT.toFixed(2)});
  vec3 v = vec3(p.x, (p.y - lift) * c - p.z * s, (p.y - lift) * s + p.z * c);
  float depth = ${DISTANCE.toFixed(1)} - v.z;
  gl_Position = vec4(v.x * ${LENS.toFixed(1)} / aspect, v.y * ${LENS.toFixed(1)}, (depth - 1.) / 11. * depth, depth);
}`;
const FRAGMENT = `#version 300 es
precision highp float; in vec3 n; in vec3 p; in float turn; in float inside;
uniform vec3 clay; uniform vec3 glaze; uniform float glazed; uniform float tall; uniform float wheel; out vec4 color;
float hash(float x){ return fract(sin(x * 91.7) * 43758.5453); }
void main(){
  vec3 m = normalize(n);
  vec3 base = clay; float gloss = .16;
  if (wheel > .5) {
    float r = length(p.xz);
    base = vec3(.2, .1, .065) * (1. + .35 * smoothstep(.02, .0, abs(fract(r * 5.) - .5) - .44));
    base *= 1. + .5 * smoothstep(.05, .0, abs(sin(turn * 1.5))) * step(.6, r);
    gloss = .1;
  } else {
    // Finger rings climb the wall as a spiral.
    float ring = sin(p.y * 62. + turn);
    m = normalize(m + vec3(0., ring * .12, 0.));
    base *= .94 + .06 * ring + .05 * (hash(floor(turn * 9.) + floor(p.y * 40.) * 17.) - .5);
    float drip = .3 + .05 * sin(turn * 5.) + .06 * sin(turn * 11. + 2.) + .035 * sin(turn * 23.);
    float line = p.y / tall - drip;
    if (glazed > .5 && (line > 0. || inside > .5)) {
      base = glaze * (.8 + .2 * smoothstep(0., .12, line)) * (.97 + .03 * ring); gloss = .75;
      m = normalize(mix(m, normalize(n), .7));
    }
    base *= .55 + .45 * smoothstep(0., .22, p.y);
    if (inside > .5) base *= .35 + .65 * smoothstep(tall - 1.1, tall, p.y);
  }
  vec3 eye = normalize(vec3(0., .42, 1.));
  vec3 key = normalize(vec3(-.65, .75, .6));
  float light = .3 + .85 * max(0., dot(m, key)) + .22 * max(0., dot(m, normalize(vec3(.9, .15, .3))));
  float shine = pow(max(0., dot(m, normalize(key + eye))), gloss > .5 ? 60. : 14.) * gloss;
  color = vec4(base * light + shine, 1.);
}`;
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

function saveModel({ radii, height }: PotShape) {
  const lines = ["# Pot in centimetres"];
  const rows = [...radii.map((r, i) => [r, (i / (N - 1)) * height]), ...radii.map((r, i) => [Math.max(0.02, r - WALL), Math.max(WALL, (i / (N - 1)) * height)]).reverse()];
  for (const [r, y] of rows) for (let s = 0; s < TURN; s++) lines.push(`v ${[Math.cos((s / TURN) * 2 * Math.PI) * r, y, Math.sin((s / TURN) * 2 * Math.PI) * r].map((v) => (v * 10).toFixed(3)).join(" ")}`);
  for (let row = 0; row < rows.length - 1; row++)
    for (let s = 0; s < TURN; s++) {
      const [a, b] = [row * TURN + s + 1, row * TURN + ((s + 1) % TURN) + 1];
      lines.push(`f ${a} ${a + TURN} ${b + TURN} ${b}`);
    }
  const around = Array.from({ length: TURN }, (_, s) => s);
  lines.push(`f ${around.map((s) => s + 1).join(" ")}`, `f ${around.map((s) => (rows.length - 1) * TURN + TURN - s).join(" ")}`);
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([lines.join("\n")], { type: "model/obj" }));
  link.download = "pot.obj";
  link.click();
  URL.revokeObjectURL(link.href);
}

export default function SanggarClay({ initialShape = "Water jar", onChange }: SanggarClayProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [shape, setShape] = useState(() => settle(curve(SHAPES[initialShape] ?? SHAPES.Bowl)));
  const [glaze, setGlaze] = useState(1);
  const [speed, setSpeed] = useState(3);
  const [failed, setFailed] = useState(false);
  const live = useRef({ shape, glaze, speed, goal: null as number[] | null, wake: () => {} });
  const hand = useRef(false);

  useEffect(() => {
    Object.assign(live.current, { shape, glaze, speed });
    live.current.wake();
  });

  useEffect(() => {
    const el = canvas.current!;
    const gl = el.getContext("webgl2", { alpha: true, antialias: true });
    if (!gl) {
      setFailed(true);
      return;
    }
    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFailed(true);
      return;
    }
    gl.useProgram(program);
    // One tube, walked up the outside and back down the inside.
    const points: number[] = [];
    const faces: number[] = [];
    const rows = [...Array.from({ length: N }, (_, i) => [i, 0]), ...Array.from({ length: N }, (_, i) => [N - 1 - i, 1])];
    rows.forEach(([i, inner], row) => {
      for (let s = 0; s <= TURN; s++) {
        points.push((s / TURN) * Math.PI * 2, i, inner);
        const a = row * (TURN + 1) + s;
        if (row < rows.length - 1 && s < TURN) faces.push(a, a + 1, a + TURN + 1, a + 1, a + TURN + 2, a + TURN + 1);
      }
    });
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(faces), gl.STATIC_DRAW);
    gl.enable(gl.DEPTH_TEST);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    gl.uniform3fv(uniform("clay"), rgb(GLAZES[0].hex));
    const disc = Array.from({ length: N }, (_, i) => (i < 6 ? [1.62, -0.2 + i * 0.036] : [1.62 * (1 - (i - 6) / (N - 7)), -0.02])).flat();

    let spin = 0;
    const draw = () => {
      const { shape: pot, glaze: coat } = live.current;
      gl.viewport(0, 0, el.width, el.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(uniform("aspect"), el.width / Math.max(1, el.height));
      gl.uniform1f(uniform("spin"), spin);
      gl.uniform1f(uniform("lift"), 1.02);
      gl.uniform1f(uniform("tall"), pot.height);
      gl.uniform3fv(uniform("glaze"), rgb(GLAZES[coat].hex));
      gl.uniform1f(uniform("glazed"), coat ? 1 : 0);
      for (const wheel of [1, 0]) {
        gl.uniform1f(uniform("wheel"), wheel);
        gl.uniform2fv(uniform("profile"), wheel ? disc : pot.radii.flatMap((r, i) => [r, (i / (N - 1)) * pot.height]));
        // The wheel is solid, so it only needs the outside half of the mesh.
        gl.drawElements(gl.TRIANGLES, wheel ? (N - 1) * TURN * 6 : faces.length, gl.UNSIGNED_SHORT, 0);
      }
    };
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let visible = false;
    const tick = () => {
      frame = 0;
      const now = live.current;
      if (!still) spin += now.speed * 0.022;
      if (now.goal) {
        const { goal } = now;
        const radii = now.shape.radii.map((r, i) => r + (goal[i] - r) * (still ? 1 : 0.14));
        if (radii.every((r, i) => Math.abs(r - goal[i]) < 0.002)) now.goal = null;
        now.shape = settle(radii);
        setShape(now.shape);
      }
      draw();
      if (visible && ((now.speed && !still) || now.goal)) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame && visible) frame = requestAnimationFrame(tick);
    };
    live.current.wake = wake;
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(2, devicePixelRatio || 1);
      el.width = el.clientWidth * ratio;
      el.height = el.clientHeight * ratio;
      draw();
    });
    resize.observe(el);
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    watch.observe(el);
    const now = live.current;
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      now.wake = () => {};
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  const update = (radii: number[]) => {
    const next = settle(radii);
    live.current.goal = null;
    live.current.shape = next;
    setShape(next);
    onChange?.(next, holds(next));
  };
  /** Pushes the wall towards a radius at one height, then smooths it the way wet clay does. */
  const press = (height: number, radius: number, firmness: number, reach: number) => {
    const { radii } = live.current.shape;
    const pushed = radii.map((r, i) => r + (Math.min(1.5, Math.max(0.2, radius)) - r) * firmness * Math.exp(-(((i / (N - 1) - height) / reach) ** 2)));
    update(pushed.map((r, i) => (pushed[Math.max(0, i - 1)] + 2 * r + pushed[Math.min(N - 1, i + 1)]) / 4));
  };
  const touch = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!hand.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    const unit = DISTANCE / LENS / (box.height / 2);
    const radius = Math.abs(event.clientX - box.left - box.width / 2) * unit;
    const height = ((box.top + box.height / 2 - event.clientY) * unit) / Math.cos(TILT) + 1.02;
    press(Math.min(1, Math.max(0, height / live.current.shape.height)), radius, 0.3, 0.13);
  };

  const widest = Math.max(...shape.radii) * 20;
  const volume = holds(shape);

  return (
    <section className="@container bg-[#F4A91F] text-[#2A140C]" style={{ fontFamily: TEXT }}>
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 @4xl:grid-cols-[minmax(0,1fr)_360px]">
        {failed ? (
          <p className="grid min-h-[360px] place-items-center p-8 text-center text-xl font-bold">This browser cannot turn the wheel. It needs WebGL 2.</p>
        ) : (
          <canvas
            ref={canvas}
            role="img"
            aria-label={`Clay pot, ${Math.round(shape.height * 10)} centimetres tall. Drag its side to shape it, or use the sliders.`}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              hand.current = true;
              touch(event);
            }}
            onPointerMove={touch}
            onPointerUp={() => (hand.current = false)}
            onPointerCancel={() => (hand.current = false)}
            className="h-[400px] w-full cursor-ew-resize touch-none @4xl:h-[620px]"
          />
        )}

        <div className="flex flex-col p-4 @md:p-6 @4xl:py-9 @4xl:pr-9 @4xl:pl-0">
          <p>
            <span className="block text-[17px]">Holds</span>
            <span style={{ fontFamily: DISPLAY }} className="block text-6xl leading-none tabular-nums @4xl:text-7xl">{(volume / 1000).toFixed(2)}<span className="ml-2 text-3xl">litres</span></span>
          </p>
          <p className="mt-3 text-[17px] tabular-nums">{Math.round(shape.height * 10)} cm tall, {Math.round(widest)} cm at its widest. The clay stays 1.3 kg.</p>

          <div role="group" aria-label="Start from" className="mt-3 flex flex-wrap gap-x-5">
            {Object.entries(SHAPES).map(([name, points]) => (
              <button
                key={name}
                type="button"
                onClick={() => {
                  live.current.goal = curve(points);
                  live.current.wake();
                }}
                className={`min-h-11 cursor-pointer text-[17px] font-bold underline decoration-2 underline-offset-4 hover:decoration-4 ${FOCUS}`}
              >
                {name}
              </button>
            ))}
          </div>

          <div className="mt-3 grid gap-x-6 @md:grid-cols-2 @4xl:grid-cols-1">
            {PARTS.map((part, i) => {
              const at = i / (PARTS.length - 1);
              const radius = shape.radii[Math.round(at * (N - 1))];
              return (
                <label key={part} className="flex min-h-11 items-center gap-3 text-[17px]">
                  <span className="w-[76px]">{part}</span>
                  <input type="range" min={0.2} max={1.5} step={0.01} value={radius} aria-valuetext={`${Math.round(radius * 20)} centimetres across`} onChange={(event) => press(at, event.target.valueAsNumber, 1, 0.16)} className="h-11 min-w-0 flex-1 cursor-pointer accent-[#2A140C]" />
                </label>
              );
            }).reverse()}
            <label className="flex min-h-11 items-center gap-3 text-[17px]">
              <span className="w-[76px]">Wheel</span>
              <input type="range" min={0} max={10} step={0.5} value={speed} aria-valuetext={speed ? `Speed ${speed}` : "Stopped"} onChange={(event) => setSpeed(event.target.valueAsNumber)} className="h-11 min-w-0 flex-1 cursor-pointer accent-[#B8281F]" />
            </label>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 @4xl:mt-auto">
            <div role="group" aria-label="Glaze" className="flex gap-1.5">
              {GLAZES.map(({ name, hex }, i) => (
                <button key={name} type="button" aria-label={name} title={name} aria-pressed={glaze === i} onClick={() => setGlaze(i)} className={`grid size-11 cursor-pointer place-items-center rounded-full border-[3px] hover:border-[#2A140C]/50 ${FOCUS} ${glaze === i ? "border-[#2A140C]" : "border-transparent"}`}>
                  <span className="size-7 rounded-full" style={{ backgroundColor: hex }} />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => saveModel(shape)} className={`min-h-12 cursor-pointer rounded-lg bg-[#2A140C] px-5 text-[17px] font-bold text-[#F7FBF8] hover:bg-[#B8281F] active:translate-y-px ${FOCUS}`}>Save .obj</button>
          </div>
        </div>
      </div>
    </section>
  );
}
