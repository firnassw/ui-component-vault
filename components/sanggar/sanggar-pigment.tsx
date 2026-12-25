// Sanggar Pigment: paint that mixes like paint. Colours are spectra combined with Kubelka-Munk theory,
// so blue and yellow really make green. Stir the dish and match the target. The spectra are approximate.
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";

export type PigmentTarget = { name: string; parts: number[] };
export type SanggarPigmentProps = { targets?: PigmentTarget[]; onMatch?: (target: PigmentTarget, difference: number) => void };

const TEXT = "'Atkinson Hyperlegible Next', 'Segoe UI', Arial, sans-serif";
const DISPLAY = "'Dela Gothic One', 'Arial Black', sans-serif";
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#F7FBF8]";

// Share of light each paint reflects, every 20 nm from 400 to 700.
const PAINTS = [
  { name: "White", reflects: [0.7, 0.86, 0.9, 0.91, 0.92, 0.92, 0.92, 0.92, 0.92, 0.92, 0.92, 0.92, 0.92, 0.92, 0.92, 0.92] },
  { name: "Yellow", reflects: [0.06, 0.06, 0.07, 0.08, 0.13, 0.36, 0.69, 0.8, 0.84, 0.86, 0.87, 0.88, 0.88, 0.89, 0.89, 0.89] },
  { name: "Red", reflects: [0.06, 0.06, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.08, 0.26, 0.6, 0.76, 0.82, 0.84, 0.85, 0.86] },
  { name: "Blue", reflects: [0.3, 0.42, 0.5, 0.52, 0.46, 0.34, 0.22, 0.12, 0.06, 0.04, 0.04, 0.04, 0.05, 0.06, 0.08, 0.12] },
  { name: "Black", reflects: Array<number>(16).fill(0.035) },
];
const TARGETS: PigmentTarget[] = [
  { name: "Village wall", parts: [6, 1, 0, 1, 0] },
  { name: "Ripe papaya", parts: [1, 4, 2, 0, 0] },
  { name: "Fired clay", parts: [2, 2, 3, 0, 1] },
  { name: "Banana leaf", parts: [0, 4, 0, 1, 0] },
  { name: "Mangosteen", parts: [1, 0, 4, 1, 1] },
];

// CIE 1931 observer and D65 daylight at the same wavelengths.
const X = [0.0143, 0.1344, 0.3483, 0.2908, 0.0956, 0.0049, 0.0633, 0.2904, 0.5945, 0.9163, 1.0622, 0.8544, 0.4479, 0.1649, 0.0468, 0.0114];
const Y = [0.0004, 0.004, 0.023, 0.06, 0.139, 0.323, 0.71, 0.954, 0.995, 0.87, 0.631, 0.381, 0.175, 0.061, 0.017, 0.0041];
const Z = [0.0679, 0.6456, 1.7471, 1.6692, 0.813, 0.272, 0.0782, 0.0203, 0.0039, 0.0017, 0.0008, 0.0002, 0, 0, 0, 0];
const D65 = [82.75, 93.43, 104.86, 117.81, 115.92, 109.35, 104.79, 104.41, 100, 95.79, 90.01, 87.7, 83.7, 80.21, 78.28, 71.61];
const BANDS = D65.length;
const WHITE_Y = D65.reduce((sum, light, i) => sum + light * Y[i], 0);
const LIGHT = [X, Y, Z].map((curve) => curve.map((value, i) => (value * D65[i]) / WHITE_Y));
/** How strongly each paint absorbs, one row of paints after another. */
const ABSORB = Float64Array.from({ length: BANDS * PAINTS.length }, (_, i) => {
  const r = PAINTS[i % PAINTS.length].reflects[Math.floor(i / PAINTS.length)];
  return (1 - r) ** 2 / (2 * r);
});

/** Mixes paints by amount and returns daylight XYZ. Absorption adds up, colours do not. */
function mix(amount: ArrayLike<number>, offset = 0) {
  const count = PAINTS.length;
  let total = 0;
  for (let p = 0; p < count; p++) total += amount[offset + p];
  let x = 0;
  let y = 0;
  let z = 0;
  for (let band = 0; band < BANDS; band++) {
    let absorb = 0;
    for (let p = 0; p < count; p++) absorb += amount[offset + p] * ABSORB[band * count + p];
    absorb /= total;
    const light = 1 + absorb - Math.sqrt(absorb * absorb + 2 * absorb);
    x += light * LIGHT[0][band];
    y += light * LIGHT[1][band];
    z += light * LIGHT[2][band];
  }
  return [x, y, z];
}
const gamma = (v: number) => 255 * (v <= 0.0031308 ? 12.92 * Math.max(0, v) : 1.055 * Math.min(1, v) ** (1 / 2.4) - 0.055);
const toRgb = ([x, y, z]: number[]) => [3.2406 * x - 1.5372 * y - 0.4986 * z, -0.9689 * x + 1.8758 * y + 0.0415 * z, 0.0557 * x - 0.204 * y + 1.057 * z].map(gamma);
const css = (parts: number[]) => `rgb(${toRgb(mix(parts)).map(Math.round).join(" ")})`;
function toLab([x, y, z]: number[]) {
  const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const [fx, fy, fz] = [f(x / 0.95047), f(y), f(z / 1.08883)];
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}
const difference = (a: number[], b: number[]) => {
  const [one, two] = [toLab(mix(a)), toLab(mix(b))];
  return Math.hypot(one[0] - two[0], one[1] - two[1], one[2] - two[2]);
};

const G = 132; // The dish is a grid of G by G cells, each holding its own amounts of paint.
const inDish = (x: number, y: number) => Math.hypot(x - G / 2 + 0.5, y - G / 2 + 0.5) < G / 2 - 1;

class Dish {
  paint = new Float32Array(G * G * PAINTS.length);
  scratch = new Float32Array(this.paint.length);
  image = new ImageData(G, G);
  sheet = Object.assign(document.createElement("canvas"), { width: G, height: G }).getContext("2d")!;
  drops = 0;
  quiet = false; // While true, paint moves but nobody works out its colour.

  /** The opening picture: five drops and a few turns of the brush, so the first thing you see is paint in motion. */
  open() {
    this.quiet = true;
    [0, 3, 0, 1, 0].forEach((pigment) => this.drop(pigment));
    for (let i = 0; i < 46; i++) {
      const turn = i * 0.2;
      const reach = G * (0.1 + i * 0.0042);
      this.stir(G / 2 + Math.cos(turn) * reach, G / 2 + Math.sin(turn) * reach, -Math.sin(turn) * 6, Math.cos(turn) * 6, [3, 1, 0, 1, 0]);
    }
    this.quiet = false;
    this.color(0, 0, G, G);
  }
  wash() {
    this.paint.fill(0);
    this.drops = 0;
    this.color(0, 0, G, G);
  }
  drop(pigment: number) {
    // Drops land on a sunflower spiral, so each one gets its own spot.
    const turn = this.drops * 2.39996 + 0.6;
    const reach = Math.min(0.36, 0.1 + 0.085 * Math.sqrt(this.drops)) * G;
    const [cx, cy] = [G / 2 + Math.cos(turn) * reach, G / 2 + Math.sin(turn) * reach];
    const radius = G * 0.135;
    this.drops++;
    const span = radius * 1.1 + 1;
    for (let y = Math.max(0, Math.floor(cy - span)); y < Math.min(G, cy + span); y++)
      for (let x = Math.max(0, Math.floor(cx - span)); x < Math.min(G, cx + span); x++) {
        const edge = radius * (1 + 0.1 * Math.sin(Math.atan2(y - cy, x - cx) * 5 + turn));
        if (!inDish(x, y) || Math.hypot(x - cx, y - cy) > edge) continue;
        const i = (y * G + x) * PAINTS.length;
        for (let p = 0; p < PAINTS.length; p++) this.paint[i + p] = p === pigment ? 1 : 0;
      }
    this.color(0, 0, G, G);
  }
  /** Drags paint along with the pointer and folds it a little closer to the finished mix. */
  stir(x: number, y: number, vx: number, vy: number, parts: number[]) {
    const radius = G * 0.17;
    const total = parts.reduce((sum, part) => sum + part, 0);
    const [x0, x1] = [Math.max(0, Math.floor(x - radius)), Math.min(G, Math.ceil(x + radius))];
    const [y0, y1] = [Math.max(0, Math.floor(y - radius)), Math.min(G, Math.ceil(y + radius))];
    const count = PAINTS.length;
    for (let j = y0; j < y1; j++)
      for (let i = x0; i < x1; i++) {
        const strength = 1 - Math.hypot(i - x, j - y) / radius;
        const cell = (j * G + i) * count;
        if (strength <= 0 || !inDish(i, j)) {
          for (let p = 0; p < count; p++) this.scratch[cell + p] = this.paint[cell + p];
          continue;
        }
        const pull = Math.min(1, strength * 1.5);
        const sx = Math.min(G - 2, Math.max(0, i - vx * pull));
        const sy = Math.min(G - 2, Math.max(0, j - vy * pull));
        const [fx, fy] = [sx - Math.floor(sx), sy - Math.floor(sy)];
        const from = (Math.floor(sy) * G + Math.floor(sx)) * count;
        let amount = 0;
        for (let p = 0; p < count; p++) {
          const { paint } = this;
          const moved = (paint[from + p] * (1 - fx) + paint[from + count + p] * fx) * (1 - fy) + (paint[from + G * count + p] * (1 - fx) + paint[from + (G + 1) * count + p] * fx) * fy;
          this.scratch[cell + p] = moved;
          amount += moved;
        }
        const fold = 0.035 * strength * Math.min(1, amount * 2);
        for (let p = 0; p < count; p++) this.scratch[cell + p] += (parts[p] / total - this.scratch[cell + p]) * fold;
      }
    for (let j = y0; j < y1; j++) this.paint.set(this.scratch.subarray((j * G + x0) * count, (j * G + x1) * count), (j * G + x0) * count);
    this.color(x0, y0, x1, y1);
  }
  blend(parts: number[], share: number) {
    const total = parts.reduce((sum, part) => sum + part, 0);
    for (let y = 0; y < G; y++)
      for (let x = 0; x < G; x++) {
        if (!inDish(x, y)) continue;
        const i = (y * G + x) * PAINTS.length;
        for (let p = 0; p < PAINTS.length; p++) this.paint[i + p] += (parts[p] / total - this.paint[i + p]) * share;
      }
    this.color(0, 0, G, G);
  }
  color(x0: number, y0: number, x1: number, y1: number) {
    if (this.quiet) return;
    const count = PAINTS.length;
    for (let y = y0; y < y1; y++)
      for (let x = x0; x < x1; x++) {
        const cell = y * G + x;
        let amount = 0;
        for (let p = 0; p < count; p++) amount += this.paint[cell * count + p];
        const solid = Math.min(1, amount * 1.6);
        const paint = amount > 0.01 ? toRgb(mix(this.paint, cell * count)) : [0, 0, 0];
        for (let c = 0; c < 3; c++) this.image.data[cell * 4 + c] = paint[c] * solid + [214, 230, 223][c] * (1 - solid);
        this.image.data[cell * 4 + 3] = 255;
      }
    this.sheet.putImageData(this.image, 0, 0);
  }
}

export default function SanggarPigment({ targets = TARGETS, onMatch }: SanggarPigmentProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const dish = useRef<Dish>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const frame = useRef(0);
  const [round, setRound] = useState(0);
  // Opens part way through a mix. Use zeros to start with a clean dish.
  const [parts, setParts] = useState([3, 1, 0, 1, 0]);
  const target = targets[round % targets.length];
  const any = parts.some(Boolean);
  const gap = any ? difference(parts, target.parts) : null;
  const matched = gap !== null && gap < 2.3;

  const show = useCallback(() => {
    const el = canvas.current;
    if (!el || !dish.current) return;
    const context = el.getContext("2d")!;
    context.imageSmoothingQuality = "high";
    context.save();
    context.beginPath();
    context.arc(el.width / 2, el.height / 2, el.width / 2 - 1, 0, Math.PI * 2);
    context.clip();
    context.drawImage(dish.current.sheet.canvas, 0, 0, el.width, el.height);
    context.restore();
  }, []);

  useEffect(() => {
    if (!dish.current) {
      dish.current = new Dish();
      dish.current.open();
    }
    show();
    return () => cancelAnimationFrame(frame.current);
  }, [show]);

  const add = (pigment: number) => {
    const next = parts.with(pigment, parts[pigment] + 1);
    dish.current!.drop(pigment);
    setParts(next);
    show();
    const now = difference(next, target.parts);
    if (now < 2.3) onMatch?.(target, now);
  };
  const stirAll = () => {
    cancelAnimationFrame(frame.current);
    let left = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 44;
    const tick = () => {
      const turn = left * 0.42;
      if (left > 1) dish.current!.stir(G / 2 + Math.cos(turn) * G * 0.27, G / 2 + Math.sin(turn) * G * 0.27, Math.sin(turn) * 9, -Math.cos(turn) * 9, parts);
      dish.current!.blend(parts, left > 1 ? 0.09 : 1);
      show();
      if (--left > 0) frame.current = requestAnimationFrame(tick);
    };
    tick();
  };
  const wash = () => {
    cancelAnimationFrame(frame.current);
    dish.current!.wash();
    setParts([0, 0, 0, 0, 0]);
    show();
  };

  const brush = (event: PointerEvent<HTMLCanvasElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const spot = { x: ((event.clientX - box.left) / box.width) * G, y: ((event.clientY - box.top) / box.height) * G };
    const from = last.current;
    if (from && any && event.buttons) {
      const steps = Math.max(1, Math.ceil(Math.hypot(spot.x - from.x, spot.y - from.y) / 7));
      for (let i = 1; i <= steps; i++)
        dish.current!.stir(from.x + ((spot.x - from.x) * i) / steps, from.y + ((spot.y - from.y) * i) / steps, (spot.x - from.x) / steps, (spot.y - from.y) / steps, parts);
      show();
    }
    last.current = spot;
  };

  const words = gap === null ? "Drop some paint in the dish." : matched ? "Matched. Nobody would spot the join." : gap < 8 ? "Close. Look along the join." : gap < 25 ? "Same family, wrong shade." : "Far off. Start with the lightest colour.";

  return (
    <section className="@container bg-[#2A140C] text-[#F7FBF8]" style={{ fontFamily: TEXT }}>
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 @4xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="flex flex-col items-center gap-6 p-4 @md:p-8 @4xl:flex-row @4xl:gap-10">
          <canvas
            ref={canvas}
            width={900}
            height={900}
            role="img"
            aria-label="Mixing dish. Drag to stir."
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              last.current = null;
              brush(event);
            }}
            onPointerMove={brush}
            className="aspect-square w-full max-w-[560px] min-w-0 cursor-crosshair touch-none rounded-full shadow-[inset_0_0_0_10px_#F7FBF8,0_0_0_12px_#F7FBF8,0_0_0_15px_#5C3D30] [max-width:min(560px,calc(100%-30px))]"
          />
          <div role="group" aria-label="Add one part of paint" className="flex w-full justify-between gap-2 @4xl:w-auto @4xl:flex-col @4xl:justify-center @4xl:gap-4">
            {PAINTS.map(({ name }, i) => (
              <button key={name} type="button" onClick={() => add(i)} aria-label={`Add one part ${name.toLowerCase()}, ${parts[i]} so far`} className={`group flex cursor-pointer flex-col items-center gap-1 rounded-lg ${FOCUS}`}>
                <span className="grid size-13 place-items-center rounded-full border-4 border-[#F7FBF8] text-xl font-bold transition-transform group-hover:scale-110 group-active:scale-95 motion-reduce:transition-none @md:size-16" style={{ backgroundColor: css([0, 0, 0, 0, 0].with(i, 1)), color: i < 2 ? "#2A140C" : "#F7FBF8" }}>{parts[i] || ""}</span>
                <span className="text-base">{name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          {/* Two swatches with no gap: the way painters judge a match. */}
          <div className="grid h-[220px] flex-1 grid-cols-2 @4xl:h-auto @4xl:min-h-[320px] @4xl:grid-cols-1">
            <div className="p-4 @md:p-6" style={{ backgroundColor: css(target.parts) }}>
              <p className="w-fit rounded bg-[#2A140C] px-2.5 py-1 text-base">Match this: <strong>{target.name}</strong></p>
            </div>
            <div className="flex items-end p-4 @md:p-6" style={{ backgroundColor: any ? css(parts) : "#F7FBF8" }}>
              <p className="w-fit rounded bg-[#2A140C] px-2.5 py-1 text-base">{any ? "Your mix, fully stirred" : "Nothing in the dish"}</p>
            </div>
          </div>
          <div className="p-4 @md:p-6">
            <div aria-live="polite">
              <p style={{ fontFamily: DISPLAY }} className={`text-4xl leading-tight ${matched ? "text-[#8FCFC0]" : "text-[#F4A91F]"}`}>{gap === null ? "No paint" : matched ? "It matches" : `${gap.toFixed(1)} apart`}</p>
              <p className="mt-1 text-[17px] leading-snug">{words}</p>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-x-2">
              <button type="button" disabled={!any} onClick={stirAll} className={`col-span-2 min-h-12 cursor-pointer rounded-lg bg-[#F4A91F] px-5 text-[17px] font-bold text-[#2A140C] hover:bg-[#F7FBF8] active:translate-y-px disabled:cursor-not-allowed disabled:bg-[#5C3D30] disabled:text-[#F7FBF8] ${FOCUS}`}>Stir it all</button>
              <button type="button" disabled={!any} onClick={wash} className={`mt-1 min-h-12 cursor-pointer justify-self-start rounded-lg text-[17px] font-bold underline decoration-2 underline-offset-4 hover:text-[#F4A91F] disabled:cursor-not-allowed disabled:no-underline ${FOCUS}`}>Wash the dish</button>
              <button type="button" onClick={() => { wash(); setRound(round + 1); }} className={`mt-1 min-h-12 cursor-pointer justify-self-end rounded-lg text-[17px] font-bold underline decoration-2 underline-offset-4 hover:text-[#F4A91F] ${FOCUS}`}>Next colour</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
