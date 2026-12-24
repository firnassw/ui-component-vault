// Sanggar Loom: a working weaving draft. Threading, tie-up and treadling decide which thread is on top,
// and the cloth is computed from them, first as one enlarged repeat and then woven at full size.
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";

export type LoomDraft = {
  name: string;
  /** Shaft of each warp thread, 0 to 3. */
  threading: number[];
  /** Shafts lifted by each treadle. */
  tieup: number[][];
  /** Treadle pressed for each weft thread, 0 to 3. */
  treadling: number[];
  /** Dye index of each warp and weft thread. */
  warp: number[];
  weft: number[];
};
export type SanggarLoomProps = { drafts?: LoomDraft[]; onChange?: (draft: LoomDraft) => void };

const TEXT = "'Atkinson Hyperlegible Next', 'Segoe UI', Arial, sans-serif";
const DISPLAY = "'Dela Gothic One', 'Arial Black', sans-serif";
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2A140C]";

const DYES = [
  { name: "lime white", hex: "#F7FBF8" },
  { name: "soga brown", hex: "#2A140C" },
  { name: "morinda red", hex: "#B8281F" },
  { name: "turmeric", hex: "#F4A91F" },
  { name: "tosca", hex: "#2F7F73" },
];
const N = 8; // Threads in one repeat, both ways.
const TWILL = [[0, 1], [1, 2], [2, 3], [3, 0]];
const STRAIGHT = [0, 1, 2, 3, 0, 1, 2, 3];
const POINT = [0, 1, 2, 3, 0, 3, 2, 1];
const all = (dye: number) => Array<number>(N).fill(dye);
const DRAFTS: LoomDraft[] = [
  { name: "Diamond", threading: POINT, tieup: TWILL, treadling: POINT, warp: all(0), weft: all(2) },
  { name: "Houndstooth", threading: STRAIGHT, tieup: TWILL, treadling: STRAIGHT, warp: [1, 1, 1, 1, 0, 0, 0, 0], weft: [1, 1, 1, 1, 0, 0, 0, 0] },
  { name: "Herringbone", threading: [0, 1, 2, 3, 1, 0, 3, 2], tieup: TWILL, treadling: STRAIGHT, warp: all(3), weft: all(1) },
  { name: "Twill", threading: STRAIGHT, tieup: TWILL, treadling: STRAIGHT, warp: all(4), weft: all(0) },
  { name: "Plain", threading: STRAIGHT, tieup: [[0, 2], [1, 3], [0, 2], [1, 3]], treadling: STRAIGHT, warp: [0, 0, 3, 3, 0, 0, 2, 2], weft: [0, 0, 3, 3, 0, 0, 2, 2] },
];

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const at = <T,>(list: T[], i: number) => list[(i + N) % N];
const warpOnTop = (draft: LoomDraft, x: number, y: number) => draft.tieup[at(draft.treadling, y)].includes(at(draft.threading, x));

/** One repeat as an image. Each thread is shaded as a round yarn that dips where it goes under. */
function paintRepeat(draft: LoomDraft, cell: number) {
  const size = N * cell;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const context = canvas.getContext("2d")!;
  const image = context.createImageData(size, size);
  const dyes = DYES.map((dye) => rgb(dye.hex));
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      const x = Math.floor(px / cell);
      const y = Math.floor(py / cell);
      const top = warpOnTop(draft, x, y);
      const u = (px + 0.5) / cell - x;
      const v = (py + 0.5) / cell - y;
      const [across, along] = top ? [u, v] : [v, u];
      const before = top ? warpOnTop(draft, x, y - 1) : !warpOnTop(draft, x - 1, y);
      const after = top ? warpOnTop(draft, x, y + 1) : !warpOnTop(draft, x + 1, y);
      const round = Math.sqrt(Math.max(0, 1 - (2 * across - 1) ** 2));
      const dip = Math.min(before ? 1 : along / 0.32, after ? 1 : (1 - along) / 0.32, 1);
      const twist = 0.95 + 0.05 * Math.sin((across * 1.4 + along * 2.6) * Math.PI * 4);
      const light = (0.3 + 0.7 * round) * (0.5 + 0.5 * dip) * twist;
      const dye = dyes[top ? at(draft.warp, x) : at(draft.weft, y)];
      const i = (py * size + px) * 4;
      for (let c = 0; c < 3; c++) image.data[i + c] = dye[c] * light + 22 * round * dip;
      image.data[i + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  return canvas;
}

/** The longest stretch a thread travels without being crossed. Long floats snag, endless ones fall out. */
function longestFloat(draft: LoomDraft) {
  let longest = 1;
  for (const vertical of [true, false]) {
    for (let line = 0; line < N; line++) {
      const side = Array.from({ length: N * 2 }, (_, i) => (vertical ? warpOnTop(draft, line, i) : warpOnTop(draft, i, line)));
      let run = 1;
      for (let i = 1; i < side.length; i++) {
        run = side[i] === side[i - 1] ? run + 1 : 1;
        longest = Math.max(longest, run);
      }
    }
  }
  return Math.min(longest, N);
}

function moveFocus(event: KeyboardEvent<HTMLElement>) {
  const step = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[event.key];
  if (!step) return;
  event.preventDefault();
  const centre = (el: Element) => {
    const box = el.getBoundingClientRect();
    return [box.x + box.width / 2, box.y + box.height / 2];
  };
  const [x, y] = centre(event.target as Element);
  let nearest: HTMLElement | undefined;
  let lowest = Infinity;
  for (const button of event.currentTarget.querySelectorAll<HTMLElement>("button")) {
    const [bx, by] = centre(button);
    const along = (bx - x) * step[0] + (by - y) * step[1];
    const across = Math.abs((bx - x) * step[1]) + Math.abs((by - y) * step[0]);
    if (along > 4 && along + across * 4 < lowest) [nearest, lowest] = [button, along + across * 4];
  }
  nearest?.focus();
}

export default function SanggarLoom({ drafts = DRAFTS, onChange }: SanggarLoomProps) {
  const [draft, setDraft] = useState(drafts[0]);
  const [tabStop, setTabStop] = useState("tie-0-0");
  const cloth = useRef<HTMLCanvasElement>(null);
  const enlarged = useRef<HTMLCanvasElement>(null);
  const woven = useRef(1); // Share of the cloth already woven, 0 to 1.
  const redraw = useRef<() => void>(() => {});

  const float = useMemo(() => longestFloat(draft), [draft]);
  const verdict = float >= N ? "One thread is never crossed. It will fall out." : float > 4 ? "Loose. It will snag on a ring." : float > 2 ? "Soft, with a little give." : "Tight. It will wear for years.";

  const change = (next: LoomDraft) => {
    setDraft(next);
    onChange?.(next);
  };

  useEffect(() => {
    const context = enlarged.current!.getContext("2d")!;
    context.drawImage(paintRepeat(draft, 44), 0, 0);
  }, [draft]);

  useEffect(() => {
    const canvas = cloth.current!;
    const context = canvas.getContext("2d")!;
    const ratio = Math.min(2, devicePixelRatio || 1);
    const cell = Math.round(9 * ratio);
    const repeat = context.createPattern(paintRepeat(draft, cell), "repeat")!;
    const draw = () => {
      const { width, height } = canvas;
      const fell = height * woven.current;
      context.fillStyle = "#2A140C";
      context.fillRect(0, 0, width, height);
      // Bare warp threads, waiting for the shuttle.
      for (let x = 0; x * cell < width; x++) {
        context.fillStyle = DYES[at(draft.warp, x)].hex;
        context.fillRect(x * cell + cell * 0.28, fell, cell * 0.44, height - fell);
      }
      context.fillStyle = repeat;
      context.fillRect(0, 0, width, fell);
      if (woven.current >= 1) return;
      // The shuttle crosses once per pass, left to right and back.
      const pass = (woven.current * 14) % 2;
      const x = (pass > 1 ? 2 - pass : pass) * width;
      const length = 74 * ratio;
      context.fillStyle = "#F4A91F";
      context.beginPath();
      context.moveTo(x - length, fell + 11 * ratio);
      context.quadraticCurveTo(x, fell - 8 * ratio, x + length, fell + 11 * ratio);
      context.quadraticCurveTo(x, fell + 30 * ratio, x - length, fell + 11 * ratio);
      context.fill();
      context.fillStyle = DYES[draft.weft[0]].hex;
      context.fillRect(x - length * 0.36, fell + 7 * ratio, length * 0.72, 8 * ratio);
    };
    redraw.current = draw;
    const resize = new ResizeObserver(() => {
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      draw();
    });
    resize.observe(canvas);
    return () => resize.disconnect();
  }, [draft]);

  const frame = useRef(0);
  const weave = useCallback(() => {
    cancelAnimationFrame(frame.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    const tick = (now: number) => {
      woven.current = Math.min(1, (now - start) / 2600);
      redraw.current();
      if (woven.current < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, []);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const save = () => {
    const sheet = document.createElement("canvas");
    sheet.width = sheet.height = N * 16 * 8;
    const context = sheet.getContext("2d")!;
    context.fillStyle = context.createPattern(paintRepeat(draft, 16), "repeat")!;
    context.fillRect(0, 0, sheet.width, sheet.height);
    const link = document.createElement("a");
    link.href = sheet.toDataURL("image/png");
    link.download = `${draft.name.toLowerCase()}-swatch.png`;
    link.click();
  };

  const peg = (id: string, label: string, on: boolean, style: { gridColumn: number; gridRow: number }, act: () => void, dye?: string) => (
    <button
      key={id}
      type="button"
      tabIndex={id === tabStop ? 0 : -1}
      aria-label={label}
      aria-pressed={dye ? undefined : on}
      onFocus={() => setTabStop(id)}
      onClick={act}
      style={style}
      className={`cursor-pointer focus-visible:z-10 ${FOCUS} ${
        dye ? "group grid place-items-center rounded-full" : `border border-[#2A140C]/35 ${on ? "bg-[#2A140C]" : "bg-[#F7FBF8] hover:bg-[#F4A91F]"}`
      }`}
    >
      {dye && <span className="size-[78%] rounded-full border-2 border-[#2A140C] group-hover:scale-115" style={{ backgroundColor: dye }} />}
    </button>
  );
  const set = (list: number[], i: number, value: number) => list.with(i, value);

  return (
    <section className="@container bg-[#8FCFC0] text-[#2A140C]" style={{ fontFamily: TEXT }}>
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="p-4 @md:p-6 @4xl:p-9">
          <div role="group" aria-label="Weave" className="-mt-2 flex flex-wrap gap-x-5">
            {drafts.map((option) => (
              <button
                key={option.name}
                type="button"
                aria-pressed={option.name === draft.name}
                onClick={() => {
                  change(option);
                  weave();
                }}
                className={`min-h-11 cursor-pointer text-[17px] decoration-[3px] underline-offset-8 hover:underline ${FOCUS} ${option.name === draft.name ? "font-bold underline" : ""}`}
              >
                {option.name}
              </button>
            ))}
          </div>

          <div
            role="group"
            aria-label="Weaving draft. Arrow keys move between pegs."
            onKeyDown={moveFocus}
            className="mt-3 grid w-fit [--c:min(44px,calc((100cqw-32px)/13.5))] grid-cols-[repeat(8,var(--c))_calc(var(--c)/2)_repeat(4,var(--c))_var(--c)] grid-rows-[var(--c)_repeat(4,var(--c))_calc(var(--c)/2)_repeat(8,var(--c))] @4xl:[--c:min(40px,calc((50cqw-72px)/14))]"
          >
            {draft.warp.map((dye, x) =>
              peg(`warp-${x}`, `Warp ${x + 1} dye: ${DYES[dye].name}. Change`, false, { gridColumn: x + 1, gridRow: 1 }, () => change({ ...draft, warp: set(draft.warp, x, (dye + 1) % DYES.length) }), DYES[dye].hex),
            )}
            {draft.threading.flatMap((shaft, x) =>
              [3, 2, 1, 0].map((s, row) => peg(`thread-${x}-${s}`, `Warp ${x + 1} on shaft ${s + 1}`, shaft === s, { gridColumn: x + 1, gridRow: row + 2 }, () => change({ ...draft, threading: set(draft.threading, x, s) }))),
            )}
            {draft.tieup.flatMap((shafts, t) =>
              [3, 2, 1, 0].map((s, row) =>
                peg(`tie-${t}-${s}`, `Treadle ${t + 1} lifts shaft ${s + 1}`, shafts.includes(s), { gridColumn: t + 10, gridRow: row + 2 }, () =>
                  change({ ...draft, tieup: draft.tieup.with(t, shafts.includes(s) ? shafts.filter((other) => other !== s) : [...shafts, s]) }),
                ),
              ),
            )}
            <canvas ref={enlarged} width={352} height={352} role="img" aria-label={`One repeat of ${draft.name}, enlarged`} className="col-start-1 col-end-9 row-start-7 row-end-15 size-full" />
            {draft.treadling.flatMap((treadle, y) =>
              [0, 1, 2, 3].map((t) => peg(`treadle-${y}-${t}`, `Weft ${y + 1} on treadle ${t + 1}`, treadle === t, { gridColumn: t + 10, gridRow: y + 7 }, () => change({ ...draft, treadling: set(draft.treadling, y, t) }))),
            )}
            {draft.weft.map((dye, y) =>
              peg(`weft-${y}`, `Weft ${y + 1} dye: ${DYES[dye].name}. Change`, false, { gridColumn: 14, gridRow: y + 7 }, () => change({ ...draft, weft: set(draft.weft, y, (dye + 1) % DYES.length) }), DYES[dye].hex),
            )}
          </div>
          <p className="mt-4 max-w-[46ch] text-base leading-snug">Top: which shaft holds each warp thread. Right: which treadle you press for each weft. The corner ties treadles to shafts.</p>
        </div>

        <div className="flex min-h-[420px] flex-col">
          <canvas ref={cloth} role="img" aria-label={`${draft.name} cloth`} className="h-[300px] w-full flex-1 @4xl:h-auto" />
          <div className="flex flex-wrap items-end justify-between gap-4 bg-[#2A140C] p-4 text-[#F7FBF8] @md:p-6">
            <p aria-live="polite">
              <span className="block text-base">Longest float</span>
              <span style={{ fontFamily: DISPLAY }} className="text-4xl leading-tight text-[#F4A91F]">{float >= N ? "endless" : float === 1 ? "1 thread" : `${float} threads`}</span>
              <span className="block text-base">{verdict}</span>
            </p>
            <span className="flex gap-2">
              <button type="button" onClick={weave} className="min-h-12 cursor-pointer rounded-lg bg-[#F4A91F] px-5 text-[17px] font-bold text-[#2A140C] hover:bg-[#F7FBF8] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#F7FBF8] active:translate-y-px">Weave it</button>
              <button type="button" onClick={save} className="min-h-12 cursor-pointer rounded-lg px-4 text-[17px] font-bold underline decoration-2 underline-offset-4 hover:text-[#F4A91F] focus-visible:outline-3 focus-visible:outline-[#F7FBF8]">Save swatch</button>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
