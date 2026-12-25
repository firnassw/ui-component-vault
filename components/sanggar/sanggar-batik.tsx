// Sanggar Batik: real wax resist. Wax keeps the colour underneath, every dye bath multiplies onto the
// bare cloth, a little dye creeps through cracks in the wax, and boiling reveals the result.
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";

export type BatikDye = { name: string; hex: string };
export type SanggarBatikProps = { dyes?: BatikDye[]; onDip?: (dye: BatikDye) => void };

const TEXT = "'Atkinson Hyperlegible Next', 'Segoe UI', Arial, sans-serif";
const DISPLAY = "'Dela Gothic One', 'Arial Black', sans-serif";
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2A140C]";
const BUTTON = `min-h-11 cursor-pointer rounded-lg px-4 text-[17px] font-bold active:translate-y-px disabled:cursor-not-allowed disabled:opacity-100 ${FOCUS}`;

const DYES: BatikDye[] = [
  { name: "Indigo", hex: "#2C4A86" },
  { name: "Soga", hex: "#8A4A18" },
  { name: "Morinda", hex: "#B8281F" },
  { name: "Turmeric", hex: "#F4A91F" },
];
const SIZE = 256; // Pixels along one tile.
const SYMMETRIES = { "Mirror 8": 8, "Turn 4": 4, "Just repeat": 1 } as const;
type Symmetry = keyof typeof SYMMETRIES;
type Point = [x: number, y: number];
type Stage = { waxed: boolean; baths: string[] };
type Step = Stage & { cloth: ImageData; wax: ImageData };

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** Every place in the tile that one point of the pen also touches. */
function images([x, y]: Point, symmetry: Symmetry): Point[] {
  const far = SIZE - x;
  const low = SIZE - y;
  if (symmetry === "Just repeat") return [[x, y]];
  const turns: Point[] = [[x, y], [low, x], [far, low], [y, far]];
  return symmetry === "Turn 4" ? turns : [...turns, [far, y], [y, x], [x, low], [low, far]];
}

let cracks: Float32Array | undefined;
/** Hairline cracks: the borders between random cells, wrapped so the tile still repeats. Worked out once. */
function crackle() {
  if (cracks) return cracks;
  const random = (i: number, salt: number) => {
    const n = Math.sin(i * salt) * 43758.5453;
    return (n - Math.floor(n)) * SIZE;
  };
  const seeds = Array.from({ length: 30 }, (_, i): Point => [random(i + 1, 127.1), random(i + 1, 311.7)]);
  const wrap = (d: number) => d - SIZE * Math.round(d / SIZE);
  const leak = new Float32Array(SIZE * SIZE);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      // The two nearest seeds, a then b.
      let ax = 0, ay = 0, a = Infinity, bx = 0, by = 0, b = Infinity;
      for (let i = 0; i < seeds.length; i++) {
        const dx = wrap(seeds[i][0] - x);
        const dy = wrap(seeds[i][1] - y);
        const d = dx * dx + dy * dy;
        if (d < a) {
          bx = ax; by = ay; b = a;
          ax = dx; ay = dy; a = d;
        } else if (d < b) {
          bx = dx; by = dy; b = d;
        }
      }
      const border = (bx * bx + by * by - ax * ax - ay * ay) / (2 * Math.hypot(bx - ax, by - ay));
      const fades = 0.5 + 0.5 * Math.sin((x * 6 * Math.PI) / SIZE + 2 * Math.sin((y * 4 * Math.PI) / SIZE));
      leak[y * SIZE + x] = Math.max(0, 1 - border / 0.95) * 0.75 * fades;
    }
  }
  return (cracks = leak);
}
const STAMPS: Record<string, (wax: CanvasRenderingContext2D) => void> = {
  Kawung: (wax) => {
    for (const [cx, cy] of [[0, 0], [SIZE, 0], [0, SIZE], [SIZE, SIZE], [SIZE / 2, SIZE / 2]]) {
      for (let turn = 0; turn < 4; turn++) {
        wax.save();
        wax.translate(cx, cy);
        wax.rotate(Math.PI / 4 + (turn * Math.PI) / 2);
        wax.beginPath();
        wax.ellipse(SIZE * 0.178, 0, SIZE * 0.15, SIZE * 0.092, 0, 0, Math.PI * 2);
        wax.fill();
        wax.restore();
      }
    }
  },
  Dots: (wax) => {
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 8; j++) {
        wax.beginPath();
        wax.arc((i + 0.5) * 32, (j + 0.5) * 32, 3.6, 0, Math.PI * 2);
        wax.fill();
      }
  },
  Lattice: (wax) => {
    wax.lineWidth = 5;
    for (let i = -4; i <= 8; i++) {
      wax.beginPath();
      wax.moveTo(i * 64, 0);
      wax.lineTo(i * 64 + SIZE, SIZE);
      wax.moveTo(i * 64 + SIZE, 0);
      wax.lineTo(i * 64, SIZE);
      wax.stroke();
    }
  },
};

class Workshop {
  cloth = new ImageData(SIZE, SIZE);
  wax = Object.assign(document.createElement("canvas"), { width: SIZE, height: SIZE }).getContext("2d", { willReadFrequently: true })!;
  tile = Object.assign(document.createElement("canvas"), { width: SIZE, height: SIZE }).getContext("2d")!;
  leak = crackle();
  history: Step[] = [];

  constructor() {
    this.wax.fillStyle = this.wax.strokeStyle = "#E9B65A";
    this.wax.lineCap = this.wax.lineJoin = "round";
    this.bleach();
    // Open on a finished kawung: white petals on soga brown, then a second waxing that leaves only
    // the outlines and seeds bare for the indigo.
    STAMPS.Kawung(this.wax);
    this.dip(rgb(DYES[1].hex));
    const { wax } = this;
    wax.fillRect(0, 0, SIZE, SIZE);
    wax.globalCompositeOperation = "destination-out";
    wax.lineWidth = 6;
    for (const [cx, cy] of [[0, 0], [SIZE, 0], [0, SIZE], [SIZE, SIZE], [SIZE / 2, SIZE / 2]])
      for (let turn = 0; turn < 4; turn++) {
        wax.save();
        wax.translate(cx, cy);
        wax.rotate(Math.PI / 4 + (turn * Math.PI) / 2);
        wax.beginPath();
        wax.ellipse(SIZE * 0.178, 0, SIZE * 0.158, SIZE * 0.1, 0, 0, Math.PI * 2);
        wax.stroke();
        for (const x of [0.135, 0.215]) {
          wax.beginPath();
          wax.arc(SIZE * x, 0, 4.2, 0, Math.PI * 2);
          wax.fill();
        }
        wax.restore();
      }
    for (const [cx, cy] of [[0, SIZE / 2], [SIZE / 2, 0], [SIZE, SIZE / 2], [SIZE / 2, SIZE]])
      for (const [x, y, radius] of [[0, 0, 7], [15, 0, 3.4], [-15, 0, 3.4], [0, 15, 3.4], [0, -15, 3.4]]) {
        wax.beginPath();
        wax.arc(cx + x, cy + y, radius, 0, Math.PI * 2);
        wax.fill();
      }
    wax.globalCompositeOperation = "source-over";
    this.dip(rgb(DYES[0].hex));
    this.boil();
  }
  remember(stage: Stage) {
    this.history = [...this.history.slice(-11), { ...stage, cloth: new ImageData(this.cloth.data.slice(), SIZE), wax: this.wax.getImageData(0, 0, SIZE, SIZE) }];
  }
  undo() {
    const step = this.history.pop();
    if (!step) return null;
    this.cloth = step.cloth;
    this.wax.putImageData(step.wax, 0, 0);
    return step;
  }
  bleach() {
    for (let i = 0; i < this.cloth.data.length; i += 4) this.cloth.data.set([247, 251, 248, 255], i);
    this.boil();
  }
  boil() {
    this.wax.clearRect(0, 0, SIZE, SIZE);
  }
  dip(dye: number[]) {
    const wax = this.wax.getImageData(0, 0, SIZE, SIZE).data;
    const { data } = this.cloth;
    for (let i = 0; i < SIZE * SIZE; i++) {
      const bare = Math.max(1 - wax[i * 4 + 3] / 255, this.leak[i]);
      const [x, y] = [((i % SIZE) * 2 * Math.PI) / SIZE, (Math.floor(i / SIZE) * 2 * Math.PI) / SIZE];
      const uptake = bare * (0.94 + 0.06 * Math.sin(3 * x + 2 * Math.sin(2 * y)) * Math.sin(4 * y + 2 * Math.sin(3 * x)));
      for (let c = 0; c < 3; c++) data[i * 4 + c] *= 1 - uptake * (1 - dye[c] / 255);
    }
  }
  draw(from: Point, to: Point, width: number, symmetry: Symmetry) {
    const starts = images(from, symmetry);
    this.wax.lineWidth = width;
    images(to, symmetry).forEach(([x, y], i) => {
      // Draw nine times so a line leaving one edge comes back in on the other.
      for (const dx of [-SIZE, 0, SIZE])
        for (const dy of [-SIZE, 0, SIZE]) {
          this.wax.beginPath();
          this.wax.moveTo(starts[i][0] + dx, starts[i][1] + dy);
          this.wax.lineTo(x + dx, y + dy);
          this.wax.stroke();
        }
    });
  }
  render() {
    this.tile.putImageData(this.cloth, 0, 0);
    this.tile.globalAlpha = 0.86;
    this.tile.drawImage(this.wax.canvas, 0, 0);
    this.tile.globalAlpha = 1;
    return this.tile.canvas;
  }
}

export default function SanggarBatik({ dyes = DYES, onDip }: SanggarBatikProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const shop = useRef<Workshop>(null);
  const last = useRef<Point | null>(null);
  const [symmetry, setSymmetry] = useState<Symmetry>("Mirror 8");
  const [nib, setNib] = useState(5);
  const [baths, setBaths] = useState<string[]>([]);
  const [waxed, setWaxed] = useState(false);
  const [steps, setSteps] = useState(0);

  const show = useCallback(() => {
    const el = canvas.current;
    if (!el || !shop.current) return;
    const context = el.getContext("2d")!;
    const pattern = context.createPattern(shop.current.render(), "repeat")!;
    const scale = el.width / (el.clientWidth || 1);
    pattern.setTransform(new DOMMatrix().scale(scale));
    context.fillStyle = pattern;
    context.fillRect(0, 0, el.width, el.height);
  }, []);

  useEffect(() => {
    const el = canvas.current!;
    shop.current ??= new Workshop();
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(2, devicePixelRatio || 1);
      el.width = el.clientWidth * ratio;
      el.height = el.clientHeight * ratio;
      show();
    });
    resize.observe(el);
    return () => resize.disconnect();
  }, [show]);

  const work = (act: (shop: Workshop) => void) => {
    const current = shop.current!;
    current.remember({ waxed, baths });
    act(current);
    setSteps(current.history.length);
    show();
  };

  const pointAt = (event: PointerEvent<HTMLCanvasElement>): Point => {
    const box = event.currentTarget.getBoundingClientRect();
    const scale = event.currentTarget.clientWidth / box.width;
    return [((event.clientX - box.left) * scale) % SIZE, ((event.clientY - box.top) * scale) % SIZE];
  };
  const pull = (event: PointerEvent<HTMLCanvasElement>) => {
    const from = last.current;
    if (!from) return;
    const to = pointAt(event);
    // Crossing into the next tile jumps from one edge to the other: start again on that side.
    if (Math.hypot(to[0] - from[0], to[1] - from[1]) < SIZE / 2) shop.current!.draw(from, to, nib, symmetry);
    last.current = to;
    show();
  };

  const advice = waxed
    ? baths.length ? "Wax more to keep this colour, dip again, or boil the wax off." : "Now dip it. Dye only reaches the bare cloth."
    : baths.length ? "Boiled clean. Draw more wax to go on, or start with white cloth." : "Draw on the cloth with hot wax. Waxed lines keep the colour they have now.";

  return (
    <section className="@container bg-[#F7FBF8] text-[#2A140C]" style={{ fontFamily: TEXT }}>
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 @4xl:grid-cols-[minmax(0,1fr)_340px]">
        <canvas
          ref={canvas}
          role="img"
          aria-label="Batik cloth. Draw on it with a pointer, or use the stamps."
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            shop.current!.remember({ waxed, baths });
            setSteps(shop.current!.history.length);
            last.current = pointAt(event);
            setWaxed(true);
            pull(event);
          }}
          onPointerMove={pull}
          onPointerUp={() => (last.current = null)}
          onPointerCancel={() => (last.current = null)}
          className="h-[360px] w-full cursor-crosshair touch-none @4xl:h-[620px]"
        />

        <div className="flex flex-col p-4 @md:p-6">
          <h2 style={{ fontFamily: DISPLAY }} className="text-3xl leading-[1.05]">{waxed ? "Waxed" : baths.length ? "Boiled" : "Draw in wax"}</h2>
          <p aria-live="polite" className="mt-2 min-h-[3lh] text-[17px] leading-snug">{advice}</p>

          <div role="group" aria-label="Dip in dye" className="mt-4 grid grid-cols-4 gap-2 @4xl:grid-cols-2 @4xl:gap-3">
            {dyes.map((dye) => (
              <button
                key={dye.name}
                type="button"
                onClick={() => {
                  work((current) => current.dip(rgb(dye.hex)));
                  setBaths([...baths, dye.name]);
                  onDip?.(dye);
                }}
                className={`group cursor-pointer rounded-lg text-center text-[17px] font-bold ${FOCUS}`}
              >
                <span className="mx-auto block aspect-square w-full max-w-[104px] rounded-full border-[9px] border-[#2A140C] transition-transform group-hover:scale-105 group-active:scale-95 motion-reduce:transition-none" style={{ backgroundColor: dye.hex }} />
                <span className="mt-1 block text-[15px] @md:text-[17px]">{dye.name}</span>
              </button>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2 @4xl:mt-auto">
            <button
              type="button"
              disabled={!waxed}
              onClick={() => {
                work((current) => current.boil());
                setWaxed(false);
              }}
              className={`${BUTTON} bg-[#2A140C] text-[#F7FBF8] hover:bg-[#B8281F] disabled:bg-[#2A140C]/12 disabled:text-[#5C3D30]`}
            >
              Boil it
            </button>
            <button
              type="button"
              disabled={!steps}
              onClick={() => {
                const back = shop.current!.undo();
                if (back) {
                  setWaxed(back.waxed);
                  setBaths(back.baths);
                }
                setSteps(shop.current!.history.length);
                show();
              }}
              className={`${BUTTON} bg-[#F4A91F] hover:bg-[#8FCFC0] disabled:bg-[#2A140C]/12 disabled:text-[#5C3D30]`}
            >
              Undo
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-7 gap-y-1 bg-[#F4A91F] px-4 py-3 @md:px-6 @4xl:col-span-2">
          <div role="group" aria-label="Copper stamps" className="flex flex-wrap gap-x-4">
            {Object.entries(STAMPS).map(([name, stamp]) => (
              <button
                key={name}
                type="button"
                onClick={() => {
                  work((current) => stamp(current.wax));
                  setWaxed(true);
                }}
                className={`min-h-11 cursor-pointer text-[17px] font-bold underline decoration-2 underline-offset-4 hover:decoration-4 ${FOCUS}`}
              >
                {`Stamp ${name.toLowerCase()}`}
              </button>
            ))}
          </div>
          <label className="flex min-h-11 items-center gap-2 text-[17px]">
            Pen
            <input type="range" min={2} max={18} value={nib} onChange={(event) => setNib(event.target.valueAsNumber)} className="h-11 w-24 cursor-pointer accent-[#2A140C]" />
          </label>
          <label className="flex min-h-11 items-center gap-2 text-[17px]">
            Symmetry
            <select value={symmetry} onChange={(event) => setSymmetry(event.target.value as Symmetry)} className={`h-11 cursor-pointer rounded-lg bg-[#F7FBF8] px-3 font-bold ${FOCUS}`}>
              {Object.keys(SYMMETRIES).map((name) => <option key={name}>{name}</option>)}
            </select>
          </label>
          <button
            type="button"
            onClick={() => {
              work((current) => current.bleach());
              setWaxed(false);
              setBaths([]);
            }}
            className={`min-h-11 cursor-pointer text-[17px] font-bold underline decoration-2 underline-offset-4 hover:decoration-4 ${FOCUS}`}
          >
            White cloth
          </button>
        </div>
      </div>
    </section>
  );
}
