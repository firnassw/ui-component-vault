// Tegel Tooltip: one tooltip shared by a whole toolbar. It waits before the first tip, then glides from tool to
// tool without waiting again, and each tip shows what the tool does to a tile, not just its name.
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

export type FloorTile = { turn: number; ink: number; kind: number };
export type TegelTooltipProps = { columns?: number; rows?: number; /** Milliseconds before the first tip. */ delay?: number; onChange?: (floor: FloorTile[]) => void };

const TYPE = { fontFamily: "'Anek Latin', 'Trebuchet MS', Arial, sans-serif" };
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-[-5px] focus-visible:outline-[#F4A3B5]";
const INKS = [
  ["#D5E6B8", "#14523F"],
  ["#F4A3B5", "#FFFFFF"],
  ["#14523F", "#F4A3B5"],
  ["#FFFFFF", "#10241D"],
] as const;
const KINDS = [
  "M13 0H27A27 27 0 0 1 0 27V13A13 13 0 0 0 13 0ZM40 13V27A13 13 0 0 0 27 40H13A27 27 0 0 1 40 13Z",
  "M0 0H40A40 40 0 0 1 0 40Z",
  "M0 0H40L0 40Z",
  "M0 0H20A20 20 0 0 0 40 20V40H20A20 20 0 0 0 0 20Z",
];
const BLANK: FloorTile = { turn: 0, ink: 0, kind: 0 };

type Tool = { name: string; key: string; tip: string; icon: string; from: FloorTile; change?: (tile: FloorTile) => FloorTile; all?: (floor: FloorTile[], columns: number) => FloorTile[] };
const turn = (tile: FloorTile) => ({ ...tile, turn: tile.turn + 1 });
const TOOLS: Tool[] = [
  { name: "Turn", key: "T", tip: "Click a tile to turn it a quarter", icon: "M20 7A13 13 0 1 0 33 20M20 1L27 7L20 13", from: BLANK, change: turn },
  { name: "Colour", key: "C", tip: "Click a tile for the next colours", icon: "M20 5L34 20L20 35L6 20ZM6 20H34", from: BLANK, change: (tile) => ({ ...tile, ink: (tile.ink + 1) % INKS.length }) },
  { name: "Pattern", key: "P", tip: "Click a tile for the next pattern", icon: "M6 6H18V18H6ZM22 22H34V34H22ZM22 6L34 18M6 22L18 34", from: BLANK, change: (tile) => ({ ...tile, kind: (tile.kind + 1) % KINDS.length }) },
  {
    name: "Mirror",
    key: "M",
    tip: "Copies the left half to the right",
    icon: "M20 4V36M14 12L5 20L14 28ZM26 12L35 20L26 28Z",
    from: { turn: 1, ink: 2, kind: 1 },
    all: (floor, columns) =>
      floor.map((tile, i) => {
        const x = i % columns;
        if (x < columns / 2) return tile;
        const twin = floor[i - x + (columns - 1 - x)];
        // A quarter turn mirrors these patterns, because each one is symmetric along its diagonal.
        return { ...twin, turn: (5 - (twin.turn % 4)) % 4 };
      }),
  },
  { name: "Shuffle", key: "S", tip: "Turns every tile at random", icon: "M4 12H12L28 28H36M4 28H12L28 12H36M31 7L36 12L31 17M31 23L36 28L31 33", from: { turn: 0, ink: 1, kind: 0 }, all: (floor) => floor.map((tile) => ({ ...tile, turn: Math.floor(Math.random() * 4) })) },
  { name: "Undo", key: "Z", tip: "Takes back the last change", icon: "M14 6L6 14L14 22M6 14H24A10 10 0 0 1 24 34H14", from: { turn: 1, ink: 0, kind: 0 } },
];

function Tile({ tile, moving = true }: { tile: FloorTile; moving?: boolean }) {
  return (
    <svg viewBox="0 0 40 40" className="block size-full" style={{ background: INKS[tile.ink][0] }} aria-hidden="true">
      <path
        d={KINDS[tile.kind]}
        fill={INKS[tile.ink][1]}
        className={`origin-center ${moving ? "transition-transform duration-300 ease-[cubic-bezier(0.3,1.35,0.5,1)] motion-reduce:transition-none" : ""}`}
        style={{ transform: `rotate(${tile.turn * 90}deg)`, transformBox: "view-box" }}
      />
    </svg>
  );
}

export default function TegelTooltip({ columns = 10, rows = 5, delay = 450, onChange }: TegelTooltipProps) {
  const [floor, setFloor] = useState<FloorTile[]>(() =>
    Array.from({ length: columns * rows }, (_, i) => ({ turn: ((i % columns) + Math.floor(i / columns)) % 2, ink: (i % columns) + Math.floor(i / columns) === 6 ? 1 : 0, kind: 0 })),
  );
  const [past, setPast] = useState<FloorTile[][]>([]);
  const [tool, setTool] = useState(0);
  const [tip, setTip] = useState<number | null>(null);
  /** The last tip stays drawn while the box fades out. */
  const [last, setLast] = useState(0);
  const [spot, setSpot] = useState({ x: 0, notch: 0, glide: false });
  const bar = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const warm = useRef(false);
  const pressed = useRef(false);
  const id = useId();

  const show = (index: number, now = false) => {
    clearTimeout(timer.current);
    const open = () => {
      warm.current = true;
      setTip(index);
      setLast(index);
    };
    if (warm.current || now) open();
    else timer.current = setTimeout(open, delay);
  };
  const hide = (now = false) => {
    clearTimeout(timer.current);
    // A short grace lets the pointer cross a gap, or move onto the tip itself, without losing it.
    timer.current = setTimeout(
      () => {
        setTip(null);
        timer.current = setTimeout(() => (warm.current = false), 250);
      },
      now ? 0 : 120,
    );
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  useLayoutEffect(() => {
    if (tip === null) return;
    const frame = bar.current!.getBoundingClientRect();
    const button = bar.current!.querySelectorAll("[data-tool]")[tip].getBoundingClientRect();
    const middle = button.left - frame.left + button.width / 2;
    const width = box.current!.offsetWidth;
    const x = Math.max(0, Math.min(frame.width - width, middle - width / 2));
    setSpot((before) => ({ x, notch: middle - x, glide: before.notch > 0 }));
  }, [tip]);

  const commit = (next: FloorTile[]) => {
    setPast((now) => [...now.slice(-40), floor]);
    setFloor(next);
    onChange?.(next);
  };
  const undo = () => {
    const before = past.at(-1);
    if (!before) return;
    setPast(past.slice(0, -1));
    setFloor(before);
    onChange?.(before);
  };
  const start = (index: number) => {
    const chosen = TOOLS[index];
    if (chosen.change) setTool(index);
    else if (chosen.all) commit(chosen.all(floor, columns));
    else undo();
  };
  const touch = (index: number) => commit(floor.map((tile, i) => (i === index ? TOOLS[tool].change!(tile) : tile)));
  const keys = (event: KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === "Escape") return hide(true);
    const index = TOOLS.findIndex((item) => item.key === event.key.toUpperCase());
    if (index >= 0) return start(index);
    const inBar = bar.current!.contains(event.target as Node);
    const grid = inBar ? [...bar.current!.querySelectorAll<HTMLElement>("[data-tool]")] : [...event.currentTarget.querySelectorAll<HTMLElement>("[data-tile]")];
    const at = grid.indexOf(event.target as HTMLElement);
    const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: inBar ? 0 : columns, ArrowUp: inBar ? 0 : -columns }[event.key];
    if (!step || at < 0) return;
    event.preventDefault();
    grid[inBar ? (at + step + grid.length) % grid.length : at + step]?.focus();
  };
  const press = (event: PointerEvent, index: number) => {
    if (event.pointerType === "mouse") return;
    // On touch a long press explains the tool, and lifting the finger does not use it.
    pressed.current = false;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      pressed.current = true;
      show(index, true);
    }, 420);
  };

  const shown = TOOLS[tip ?? last];
  const after = shown.change ? shown.change(shown.from) : shown.name === "Mirror" ? { ...shown.from, turn: 0 } : shown.name === "Shuffle" ? { ...shown.from, turn: 1 } : BLANK;

  return (
    <section style={TYPE} onKeyDown={keys} className="@container w-full bg-white text-[#10241D]">
      <div role="group" aria-label={`Floor. ${TOOLS[tool].tip}`} className="grid gap-0.5 bg-white" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
        {floor.map((tile, i) => (
          <button
            key={i}
            type="button"
            data-tile
            tabIndex={i ? -1 : 0}
            aria-label={`Tile ${Math.floor(i / columns) + 1}, ${(i % columns) + 1}`}
            onClick={() => touch(i)}
            className="relative block aspect-square hover:z-10 hover:shadow-[0_0_0_3px_#10241D] focus-visible:z-10 focus-visible:outline-4 focus-visible:outline-[#10241D]"
          >
            <Tile tile={tile} />
          </button>
        ))}
      </div>

      <div ref={bar} role="toolbar" aria-label="Floor tools" onPointerLeave={(event) => event.pointerType === "mouse" && hide()} className="relative mt-0.5 grid grid-cols-6 gap-0.5">
        <div
          ref={box}
          aria-hidden="true"
          onPointerEnter={() => tip !== null && show(tip, true)}
          className={`absolute bottom-full left-0 z-20 flex w-max max-w-full items-center gap-4 bg-[#10241D] py-3 pr-5 pl-3 text-white ${spot.glide ? "transition-[transform,opacity]" : "transition-opacity"} duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${tip === null ? "pointer-events-none opacity-0" : "opacity-100"}`}
          style={{ transform: `translateX(${spot.x}px)` }}
        >
          <span className="flex items-center gap-2">
            <span className="size-12">
              <Tile tile={shown.from} moving={false} />
            </span>
            <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
              <path d="M4 1L9 6L4 11" stroke="currentColor" strokeWidth="2.2" fill="none" />
            </svg>
            <span className="size-12">
              <Tile key={shown.name} tile={after} moving={false} />
            </span>
          </span>
          <span className="max-w-[22ch]">
            <b className="flex items-center gap-2 text-[19px] leading-6 font-semibold">
              {shown.name}
              <kbd className="grid h-6 min-w-6 place-items-center bg-[#D5E6B8] px-1 font-[inherit] text-[16px] leading-none text-[#10241D]">{shown.key}</kbd>
            </b>
            <span className="mt-1 block text-[16px] leading-5">{shown.tip}</span>
          </span>
        </div>
        {TOOLS.map((item, i) => {
          const on = item.change && i === tool;
          return (
            <button
              key={item.name}
              type="button"
              data-tool
              tabIndex={i === tool ? 0 : -1}
              aria-label={item.name}
              aria-pressed={item.change ? on : undefined}
              aria-describedby={`${id}-${i}`}
              aria-keyshortcuts={item.key}
              aria-disabled={item.name === "Undo" && !past.length ? true : undefined}
              onPointerEnter={(event) => event.pointerType === "mouse" && show(i)}
              onFocus={(event) => event.currentTarget.matches(":focus-visible") && show(i, true)}
              onBlur={() => hide()}
              onPointerDown={(event) => press(event, i)}
              onPointerUp={(event) => event.pointerType !== "mouse" && (pressed.current ? hide() : clearTimeout(timer.current))}
              onContextMenu={(event) => event.preventDefault()}
              onClick={() => {
                if (pressed.current) pressed.current = false;
                else start(i);
              }}
              className={`grid h-[88px] touch-manipulation place-items-center select-none aria-disabled:cursor-not-allowed ${on ? "bg-[#14523F] text-white" : "bg-[#D5E6B8] hover:bg-[#F4A3B5]"} ${tip === i && !on ? "bg-[#F4A3B5]" : ""} ${FOCUS} ${on ? "" : "focus-visible:outline-[#10241D]"}`}
            >
              <svg viewBox="0 0 40 40" className={`size-10 ${item.name === "Undo" && !past.length ? "opacity-40" : ""}`} aria-hidden="true">
                <path d={item.icon} fill="none" stroke="currentColor" strokeWidth="3.4" />
              </svg>
              <span id={`${id}-${i}`} hidden>
                {item.tip}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
