// Tegel Tabs: tabs that measure themselves. What does not fit folds into a More menu, tabs can be dragged or moved
// with the keyboard, and every room keeps its own settings while you look at another.
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

export type Room = { id: string; name: string; width: number; length: number; pattern: number };
export type TegelTabsProps = { rooms?: Room[]; onOrder?: (ids: string[]) => void; onChange?: (room: Room) => void };

const TYPE = { fontFamily: "'Anek Latin', 'Trebuchet MS', Arial, sans-serif" };
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-[-4px] focus-visible:outline-[#10241D]";
const PATTERNS = [
  ["Melati", "#14523F", "#F4A3B5", "M20 20Q11 10 20 1Q29 10 20 20Q30 11 39 20Q30 29 20 20Q29 30 20 39Q11 30 20 20Q10 29 1 20Q10 11 20 20Z"],
  ["Bintang", "#F4A3B5", "#14523F", "M20 2L25.3 7.2H32.8V14.7L38 20L32.8 25.3V32.8H25.3L20 38L14.7 32.8H7.2V25.3L2 20L7.2 14.7V7.2H14.7Z"],
  ["Ceplok", "#D5E6B8", "#14523F", "M0 0Q20 0 20 20Q0 20 0 0ZM40 0Q40 20 20 20Q20 0 40 0ZM40 40Q20 40 20 20Q40 20 40 40ZM0 40Q0 20 20 20Q20 40 0 40Z"],
  ["Papan", "#FFFFFF", "#10241D", "M0 0H20V20H0ZM20 20H40V40H20Z"],
] as const;
const ROOMS: Room[] = [
  { id: "veranda", name: "Veranda", width: 4.4, length: 2.6, pattern: 0 },
  { id: "living", name: "Living room", width: 5, length: 3.2, pattern: 2 },
  { id: "kitchen", name: "Kitchen", width: 3.2, length: 2.6, pattern: 1 },
  { id: "bathroom", name: "Bathroom", width: 2, length: 1.8, pattern: 3 },
  { id: "hall", name: "Hallway", width: 5.2, length: 1.2, pattern: 2 },
  { id: "bedroom", name: "Bedroom", width: 3.6, length: 3, pattern: 0 },
  { id: "laundry", name: "Laundry", width: 2.2, length: 1.6, pattern: 3 },
];
const MORE = 104;

export default function TegelTabs({ rooms: given = ROOMS, onOrder, onChange }: TegelTabsProps) {
  const [rooms, setRooms] = useState(given);
  const [active, setActive] = useState(given[0].id);
  const [widths, setWidths] = useState<Record<string, number>>({});
  const [space, setSpace] = useState(0);
  const [open, setOpen] = useState(false);
  const [drag, setDrag] = useState<{ id: string; shift: number; to: number } | null>(null);
  const [said, setSaid] = useState("");
  const strip = useRef<HTMLDivElement>(null);
  const ruler = useRef<HTMLDivElement>(null);
  const more = useRef<HTMLDivElement>(null);
  const grip = useRef<{ x: number; id: string; moved: boolean; to: number } | null>(null);
  const id = useId();

  useLayoutEffect(() => {
    const read = () => {
      setSpace(strip.current!.clientWidth);
      setWidths(Object.fromEntries([...ruler.current!.children].map((child, i) => [rooms[i].id, (child as HTMLElement).offsetWidth + 1])));
    };
    read();
    const observer = new ResizeObserver(read);
    observer.observe(strip.current!);
    observer.observe(ruler.current!);
    return () => observer.disconnect();
  }, [rooms]);
  useEffect(() => {
    if (!open) return;
    const outside = (event: globalThis.PointerEvent) => !more.current?.contains(event.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  // As many as fit, in order. The open tab always gets a place, even when it comes from the menu.
  const width = (room: Room) => widths[room.id] ?? 0;
  const everything = rooms.reduce((sum, room) => sum + width(room) + 2, 0) <= space + 2;
  let shown = rooms;
  if (!everything && space) {
    const current = rooms.find((room) => room.id === active)!;
    let left = space - MORE - width(current) - 2;
    shown = [];
    for (const room of rooms) {
      left -= room === current ? 0 : width(room) + 2;
      if (room === current || left >= 0) shown.push(room);
    }
  }
  const hidden = rooms.filter((room) => !shown.includes(room));

  const order = (next: Room[], name: string) => {
    setRooms(next);
    onOrder?.(next.map((room) => room.id));
    setSaid(`${name} is now number ${next.findIndex((room) => room.name === name) + 1} of ${next.length}`);
  };
  const place = (list: Room[], from: number, to: number) => {
    const next = [...list];
    next.splice(to, 0, next.splice(from, 1)[0]);
    return next;
  };
  const pick = (key: string, focus = false) => {
    setActive(key);
    setOpen(false);
    if (focus) requestAnimationFrame(() => document.getElementById(`${id}-tab-${key}`)?.focus());
  };
  const keys = (event: KeyboardEvent, room: Room) => {
    const at = rooms.indexOf(room);
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (step && (event.altKey || event.ctrlKey)) {
      event.preventDefault();
      const to = at + step;
      if (to < 0 || to >= rooms.length) return;
      order(place(rooms, at, to), room.name);
      return requestAnimationFrame(() => document.getElementById(`${id}-tab-${room.id}`)?.focus());
    }
    const next = step ? (at + step + rooms.length) % rooms.length : { Home: 0, End: rooms.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    pick(rooms[next].id, true);
  };
  const move = (event: PointerEvent<HTMLButtonElement>) => {
    const hold = grip.current;
    if (!hold) return;
    const shift = event.clientX - hold.x;
    if (!hold.moved && Math.abs(shift) < 6) return;
    if (!hold.moved) event.currentTarget.setPointerCapture(event.pointerId);
    hold.moved = true;
    const from = shown.findIndex((room) => room.id === hold.id);
    // It takes a new place once it covers half of its neighbour.
    let to = from;
    let gone = 0;
    while (shift > 0 && to < shown.length - 1 && shift - gone > width(shown[to + 1]) / 2) gone += width(shown[++to]) + 2;
    while (shift < 0 && to > 0 && -shift - gone > width(shown[to - 1]) / 2) gone += width(shown[--to]) + 2;
    hold.to = to;
    setDrag({ id: hold.id, shift, to });
  };
  const drop = () => {
    const hold = grip.current;
    grip.current = null;
    if (!hold?.moved) return setDrag(null);
    const from = rooms.findIndex((room) => room.id === hold.id);
    const to = rooms.indexOf(shown[hold.to]);
    if (from !== to) order(place(rooms, from, to), rooms[from].name);
    setDrag(null);
  };
  const slide = (room: Room, i: number) => {
    if (!drag) return "";
    if (room.id === drag.id) return `translateX(${drag.shift}px)`;
    const from = shown.findIndex((other) => other.id === drag.id);
    const moved = width(shown[from]) + 2;
    if (i > from && i <= drag.to) return `translateX(${-moved}px)`;
    if (i < from && i >= drag.to) return `translateX(${moved}px)`;
    return "translateX(0)";
  };

  const room = rooms.find((item) => item.id === active)!;
  const edit = (change: Partial<Room>) => {
    const next = { ...room, ...change };
    setRooms(rooms.map((item) => (item === room ? next : item)));
    onChange?.(next);
  };
  const tiles = Math.ceil(room.width * 5) * Math.ceil(room.length * 5);
  const face = "h-14 px-3.5 text-[19px] @md:px-5 font-semibold whitespace-nowrap";

  return (
    <section style={TYPE} className="@container w-full bg-[#D5E6B8] text-[#10241D]">
      <div className="p-5 @2xl:p-9">
        <div ref={ruler} aria-hidden="true" className="invisible absolute flex h-0 overflow-hidden">
          {rooms.map((item) => (
            <span key={item.id} className={face}>
              {item.name}
            </span>
          ))}
        </div>
        <div ref={strip} className="relative flex gap-0.5">
          <div role="tablist" aria-label="Rooms" className="flex gap-0.5">
            {shown.map((item, i) => {
              const on = item.id === active;
              const held = drag?.id === item.id;
              return (
                <button
                  key={item.id}
                  id={`${id}-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls={`${id}-panel`}
                  aria-keyshortcuts="Alt+ArrowLeft Alt+ArrowRight"
                  tabIndex={on ? 0 : -1}
                  onPointerDown={(event) => {
                    if (event.button) return;
                    grip.current = { x: event.clientX, id: item.id, moved: false, to: i };
                    if (event.pointerType === "mouse") pick(item.id);
                  }}
                  onPointerMove={move}
                  onPointerUp={drop}
                  onPointerCancel={drop}
                  onClick={() => pick(item.id)}
                  onKeyDown={(event) => keys(event, item)}
                  className={`relative touch-pan-y select-none ${face} ${on ? "bg-white" : "bg-[#C3D99D] hover:bg-[#F4A3B5]"} ${held ? "z-10 cursor-grabbing shadow-[0_8px_24px_#10241D40]" : drag ? "transition-transform duration-200 motion-reduce:transition-none" : ""} ${FOCUS}`}
                  style={{ transform: slide(item, i) }}
                >
                  {item.name}
                  {on && <i className="absolute inset-x-0 top-0 h-1.5 bg-[#14523F]" />}
                </button>
              );
            })}
          </div>
          {hidden.length > 0 && (
            <div
              ref={more}
              className="relative ml-auto"
              onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setOpen(false);
                  more.current?.querySelector("button")?.focus();
                }
                if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
                event.preventDefault();
                setOpen(true);
                const list = more.current!;
                requestAnimationFrame(() => {
                  const all = [...list.querySelectorAll<HTMLElement>("[role=menuitem]")];
                  const at = all.indexOf(document.activeElement as HTMLElement);
                  all[(at + (event.key === "ArrowDown" ? 1 : at < 0 ? 0 : -1) + all.length) % all.length]?.focus();
                });
              }}
            >
              <button type="button" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)} className={`h-14 px-4 text-[19px] font-semibold whitespace-nowrap tabular-nums ${open ? "bg-[#10241D] text-white" : "bg-[#C3D99D] hover:bg-[#F4A3B5]"} ${FOCUS}`}>
                {hidden.length} more
              </button>
              {open && (
                <div role="menu" aria-label="More rooms" className="absolute top-full right-0 z-20 mt-0.5 w-56 bg-white shadow-[0_14px_40px_#10241D59]">
                  {hidden.map((item) => (
                    <button key={item.id} type="button" role="menuitem" onClick={() => pick(item.id, true)} className="block h-13 w-full px-5 text-left text-[19px] font-semibold outline-none hover:bg-[#D5E6B8] focus-visible:bg-[#14523F] focus-visible:text-white">
                      {item.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} tabIndex={0} className={`bg-white p-5 @2xl:p-7 ${FOCUS}`}>
          {/* One svg unit is one tile of 20 cm, so every room is drawn to the same scale. */}
          <svg viewBox="0 0 30 16" className="block w-full" role="img" aria-label={`${room.name}, ${room.width.toFixed(1)} by ${room.length.toFixed(1)} metres, drawn to scale`}>
            <defs>
              <pattern id={`${id}-floor`} width="1" height="1" patternUnits="userSpaceOnUse">
                <g transform="scale(0.025)">
                  <path d="M0 0H40V40H0Z" fill={PATTERNS[room.pattern][1]} />
                  <path d={PATTERNS[room.pattern][3]} fill={PATTERNS[room.pattern][2]} />
                </g>
              </pattern>
            </defs>
            <path d="M0 0H30V16H0Z" fill="#EDF3E1" />
            <rect width={Math.ceil(room.width * 5)} height={Math.ceil(room.length * 5)} fill={`url(#${id}-floor)`} stroke="#10241D" strokeWidth="0.18" className="transition-[width,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none" />
          </svg>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <p className="text-[clamp(28px,5.4cqw,40px)] leading-[1.05] font-bold tracking-[-0.015em] tabular-nums">{tiles} tiles</p>
            <div className="flex flex-wrap items-end gap-x-4 gap-y-3">
              {(["width", "length"] as const).map((side) => (
                <label key={side} className="block w-32 text-[16px] leading-5">
                  <span className="flex justify-between">
                    {side === "width" ? "Width" : "Length"} <b className="font-semibold tabular-nums">{room[side].toFixed(1)} m</b>
                  </span>
                  <input type="range" min={1} max={side === "width" ? 6 : 3.2} step={0.2} value={room[side]} onChange={(event) => edit({ [side]: +event.target.value })} className="h-9 w-full cursor-pointer accent-[#14523F]" />
                </label>
              ))}
              <button type="button" onClick={() => edit({ pattern: (room.pattern + 1) % PATTERNS.length })} className={`h-12 bg-[#F4A3B5] px-4 text-[17px] font-semibold hover:bg-[#D5E6B8] ${FOCUS}`}>
                Next pattern
              </button>
            </div>
          </div>
        </div>
        <p role="status" className="min-h-9 pt-3 text-[17px] leading-6">
          {said || "Drag a tab to move it, or hold Alt and press an arrow key."}
        </p>
      </div>
    </section>
  );
}
