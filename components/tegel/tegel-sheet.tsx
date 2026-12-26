// Tegel Sheet: a bottom sheet with three resting heights. It follows the finger, keeps the speed of a flick,
// and hands over between scrolling its list and moving itself. The floor behind stays in use.
import { useCallback, useEffect, useId, useRef, useState, type PointerEvent } from "react";

export type SheetPattern = { name: string; price: number; base: string; parts: [fill: string, path: string][] };
export type TegelSheetProps = {
  patterns?: SheetPattern[];
  defaultRest?: 0 | 1 | 2;
  onAdd?: (pattern: SheetPattern, tiles: number) => void;
};

const TYPE = { fontFamily: "'Anek Latin', 'Trebuchet MS', Arial, sans-serif" };
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-[-3px] focus-visible:outline-[#10241D]";
const [G, P, L, W, I] = ["#14523F", "#F4A3B5", "#D5E6B8", "#FFFFFF", "#10241D"];
const CORNERS = "M0 0H11A11 11 0 0 1 0 11ZM40 0V11A11 11 0 0 1 29 0ZM40 40H29A11 11 0 0 1 40 29ZM0 40V29A11 11 0 0 1 11 40Z";
const PETALS = "M20 20Q11 10 20 1Q29 10 20 20Q30 11 39 20Q30 29 20 20Q29 30 20 39Q11 30 20 20Q10 29 1 20Q10 11 20 20Z";
const SMALL = "M20 11L29 20L20 29L11 20Z";
const PATTERNS: SheetPattern[] = [
  { name: "Teratai", price: 34_000, base: P, parts: [[W, CORNERS], [G, "M20 0C21 12 28 19 40 20C28 21 21 28 20 40C19 28 12 21 0 20C12 19 19 12 20 0Z"]] },
  { name: "Melati", price: 28_000, base: G, parts: [[L, CORNERS], [P, PETALS]] },
  { name: "Ceplok", price: 26_500, base: W, parts: [[G, "M0 0Q20 0 20 20Q0 20 0 0ZM40 0Q40 20 20 20Q20 0 40 0ZM40 40Q20 40 20 20Q40 20 40 40ZM0 40Q0 20 20 20Q20 40 0 40Z"]] },
  { name: "Ombak", price: 31_000, base: L, parts: [[G, "M13 0H27A27 27 0 0 1 0 27V13A13 13 0 0 0 13 0ZM40 13V27A13 13 0 0 0 27 40H13A27 27 0 0 1 40 13Z"]] },
  { name: "Wajik", price: 22_000, base: P, parts: [[G, "M20 0L40 20L20 40L0 20Z"], [L, SMALL]] },
  { name: "Papan", price: 18_500, base: W, parts: [[I, "M0 0H20V20H0ZM20 20H40V40H20Z"]] },
  { name: "Sisik", price: 29_500, base: G, parts: [[L, "M0 0A20 20 0 0 0 40 0ZM0 40V20A20 20 0 0 0 20 40ZM40 40V20A20 20 0 0 1 20 40Z"]] },
  { name: "Palang", price: 24_000, base: L, parts: [[P, "M14 0H26V14H40V26H26V40H14V26H0V14H14Z"], [G, SMALL]] },
];
/** Visible height at each rest, in pixels. */
const RESTS = [104, 356, 572];
const FULL = RESTS[2];

export default function TegelSheet({ patterns = PATTERNS, defaultRest = 1, onAdd }: TegelSheetProps) {
  const [rest, setRest] = useState<number>(defaultRest);
  const [chosen, setChosen] = useState(0);
  const [size, setSize] = useState({ width: 3, length: 4 });
  const [atTop, setAtTop] = useState(true);
  const [said, setSaid] = useState("");
  const floor = useId();
  const panel = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const motion = useRef({ height: RESTS[defaultRest], speed: 0, frame: 0 });
  const grip = useRef<{ y: number; from: number; trail: [number, number][]; moved: boolean } | null>(null);
  const swallow = useRef(false);

  const draw = () => {
    panel.current!.style.transform = `translateY(${FULL - motion.current.height}px)`;
  };
  /** A damped spring, started with whatever speed the finger had. */
  const settle = useCallback((index: number) => {
    setRest(index);
    const now = motion.current;
    cancelAnimationFrame(now.frame);
    const target = RESTS[index];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      now.height = target;
      now.speed = 0;
      return draw();
    }
    let before = performance.now();
    const step = (time: number) => {
      let left = Math.min(0.05, (time - before) / 1000);
      before = time;
      while (left > 0) {
        const slice = Math.min(left, 1 / 240);
        now.speed += (-320 * (now.height - target) - 34 * now.speed) * slice;
        now.height += now.speed * slice;
        left -= slice;
      }
      if (Math.abs(now.height - target) < 0.3 && Math.abs(now.speed) < 4) {
        now.height = target;
        now.speed = 0;
      } else now.frame = requestAnimationFrame(step);
      draw();
    };
    now.frame = requestAnimationFrame(step);
  }, []);
  useEffect(() => {
    draw();
    const now = motion.current;
    return () => cancelAnimationFrame(now.frame);
  }, []);

  const down = (event: PointerEvent, fromList = false) => {
    if (event.button || (fromList && event.pointerType === "mouse")) return;
    // Inside a full sheet the list scrolls, unless it is already at its top and the finger goes down.
    if (fromList && rest === 2 && list.current!.scrollTop > 0) return;
    grip.current = { y: event.clientY, from: motion.current.height, trail: [[event.timeStamp, event.clientY]], moved: false };
    swallow.current = false;
  };
  const move = (event: PointerEvent, fromList = false) => {
    const hold = grip.current;
    if (!hold) return;
    const up = hold.y - event.clientY;
    if (!hold.moved) {
      if (Math.abs(up) < 5) return;
      if (fromList && rest === 2 && up > 0) return void (grip.current = null);
      hold.moved = true;
      cancelAnimationFrame(motion.current.frame);
      hold.from = motion.current.height;
      hold.y = event.clientY;
      event.currentTarget.setPointerCapture(event.pointerId);
      return;
    }
    const free = hold.from + up;
    // Past the last rest it still moves, but only a quarter as far.
    motion.current.height = free > FULL ? FULL + (free - FULL) / 4 : free < RESTS[0] ? RESTS[0] - (RESTS[0] - free) / 4 : free;
    hold.trail = [...hold.trail.filter(([time]) => event.timeStamp - time < 90), [event.timeStamp, event.clientY]];
    draw();
  };
  const release = (event: PointerEvent) => {
    const hold = grip.current;
    grip.current = null;
    if (!hold?.moved) return;
    swallow.current = true;
    // Only the last moments count, so a finger that stops first is not a flick.
    const recent = [...hold.trail, [event.timeStamp, event.clientY] as const].filter(([time]) => event.timeStamp - time < 100);
    const [first, last] = [recent[0], recent.at(-1)];
    const speed = first && last && last[0] > first[0] ? ((first[1] - last[1]) / (last[0] - first[0])) * 1000 : 0;
    motion.current.speed = speed;
    const landing = motion.current.height + speed * 0.18;
    settle(RESTS.reduce((best, height, i) => (Math.abs(height - landing) < Math.abs(RESTS[best] - landing) ? i : best), 0));
  };

  const pattern = patterns[chosen];
  const tiles = Math.ceil(size.width * size.length * 25 * 1.1);
  const total = `Rp${(tiles * pattern.price).toLocaleString("id-ID")}`;

  return (
    <section style={TYPE} className="@container relative isolate h-[640px] w-full overflow-clip bg-white text-[#10241D]">
      <svg className="absolute inset-0 -z-10 size-full" role="img" aria-label={`A floor laid with ${pattern.name}`}>
        <defs>
          <pattern id={floor} width="96" height="96" patternUnits="userSpaceOnUse">
            <g transform="scale(2.4)">
              <path d="M0 0H39.4V39.4H0Z" fill={pattern.base} />
              {pattern.parts.map(([fill, path], i) => (
                <path key={i} d={path} fill={fill} transform="scale(0.985)" />
              ))}
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${floor})`} />
      </svg>

      <div
        ref={panel}
        role="region"
        aria-label="Tile picker"
        // Tabbing into the hidden part opens the sheet, so focus is never out of sight.
        onFocus={(event) => rest === 0 && list.current!.contains(event.target) && event.target.matches(":focus-visible") && settle(1)}
        className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[600px] flex-col bg-white shadow-[0_-10px_40px_#10241D59]"
        style={{ height: FULL, transform: `translateY(${FULL - RESTS[defaultRest]}px)` }}
      >
        {/* The strip below keeps the floor hidden when the sheet is pulled past its top. */}
        <div className="absolute inset-x-0 top-full h-40 bg-white" />
        <div
          onPointerDown={(event) => down(event)}
          onPointerMove={(event) => move(event)}
          onPointerUp={release}
          onPointerCancel={release}
          onClickCapture={(event) => {
            if (swallow.current) event.stopPropagation();
            swallow.current = false;
          }}
          className="shrink-0 cursor-grab touch-none select-none active:cursor-grabbing"
        >
          <button
            type="button"
            aria-expanded={rest > 0}
            aria-label={rest === 0 ? "Open the tile picker" : rest === 1 ? "Open it fully" : "Fold it down"}
            onClick={() => settle((rest + 1) % 3)}
            onKeyDown={(event) => {
              const next = { ArrowUp: rest + 1, ArrowDown: rest - 1, Home: 0, End: 2 }[event.key];
              if (next === undefined) return;
              event.preventDefault();
              settle(Math.max(0, Math.min(2, next)));
            }}
            className={`relative grid h-7 w-full place-items-center after:absolute after:inset-x-0 after:top-0 after:h-10 ${FOCUS}`}
          >
            <span className="flex gap-0.5">
              {RESTS.map((_, i) => (
                <i key={i} className={`h-1.5 w-6 ${i <= rest ? "bg-[#14523F]" : "bg-[#BFD29B]"}`} />
              ))}
            </span>
          </button>
          <div className="flex h-[76px] items-center justify-between gap-4 px-5">
            <div className="min-w-0">
              <h2 className="truncate text-[30px] leading-9 font-bold tracking-[-0.01em]">{pattern.name}</h2>
              <p className="text-[17px] leading-5 tabular-nums">Rp{pattern.price.toLocaleString("id-ID")} a tile</p>
            </div>
            <button
              type="button"
              onClick={() => {
                onAdd?.(pattern, tiles);
                setSaid(`${tiles} tiles of ${pattern.name} added`);
              }}
              className={`h-13 shrink-0 bg-[#14523F] px-5 text-[19px] font-semibold text-white tabular-nums hover:bg-[#10241D] ${FOCUS} focus-visible:outline-[#F4A3B5]`}
            >
              Add {tiles} tiles
            </button>
          </div>
        </div>

        <div
          ref={list}
          onScroll={(event) => setAtTop(event.currentTarget.scrollTop <= 0)}
          onPointerDown={(event) => down(event, true)}
          onPointerMove={(event) => move(event, true)}
          onPointerUp={release}
          onPointerCancel={release}
          onClickCapture={(event) => {
            if (swallow.current) event.stopPropagation();
            swallow.current = false;
          }}
          className={`min-h-0 flex-1 overscroll-contain px-5 pb-5 ${rest === 2 ? "overflow-y-auto" : "overflow-hidden"}`}
          style={{ touchAction: rest < 2 ? "none" : atTop ? "pan-down" : "pan-y" }}
        >
          <div role="radiogroup" aria-label="Pattern" className="grid grid-cols-4 gap-0.5">
            {patterns.map((item, i) => (
              <button
                key={item.name}
                type="button"
                role="radio"
                aria-checked={i === chosen}
                tabIndex={i === chosen ? 0 : -1}
                onClick={() => {
                  setChosen(i);
                  setSaid("");
                }}
                onKeyDown={(event) => {
                  const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 4, ArrowUp: -4 }[event.key];
                  if (!step) return;
                  event.preventDefault();
                  const next = (i + step + patterns.length) % patterns.length;
                  setChosen(next);
                  (event.currentTarget.parentElement!.children[next] as HTMLElement).focus();
                }}
                className={`relative block text-left focus-visible:z-10 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#10241D] ${i === chosen ? "bg-[#10241D] text-white" : "bg-[#EDF3E1] hover:bg-[#D5E6B8]"}`}
              >
                <svg viewBox="0 0 40 40" className="block w-full" style={{ background: item.base }} aria-hidden="true">
                  {item.parts.map(([fill, path], k) => (
                    <path key={k} d={path} fill={fill} />
                  ))}
                </svg>
                <span className="block truncate px-2 py-1.5 text-[16px] leading-5 font-semibold">{item.name}</span>
              </button>
            ))}
          </div>
          <h3 className="mt-6 text-[22px] leading-7 font-semibold">How big is the room?</h3>
          <div className="mt-2 grid grid-cols-2 gap-x-6">
            {(["width", "length"] as const).map((side) => (
              <label key={side} className="block text-[17px]">
                <span className="flex justify-between">
                  {side === "width" ? "Width" : "Length"} <b className="font-semibold tabular-nums">{size[side].toFixed(1)} m</b>
                </span>
                <input
                  type="range"
                  min={1}
                  max={8}
                  step={0.1}
                  value={size[side]}
                  onPointerDown={(event) => event.stopPropagation()}
                  onChange={(event) => setSize({ ...size, [side]: +event.target.value })}
                  className="h-11 w-full cursor-pointer accent-[#14523F]"
                />
              </label>
            ))}
          </div>
          <p role="status" className="mt-1 text-[17px] leading-6 tabular-nums">
            {said || `${total} for ${tiles} tiles of 20 by 20 cm, with 10% spare.`}
          </p>
        </div>
      </div>
    </section>
  );
}
