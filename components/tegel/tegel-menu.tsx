// Tegel Menu: a dropdown and right-click menu with submenus that forgive diagonal mouse moves, search by first
// letter, full arrow keys, and drill-down panels on a phone. It finds room for itself on every side.
import { Fragment, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";

export type MenuItem = {
  label: string;
  keys?: string;
  art?: ReactNode;
  checked?: boolean;
  danger?: boolean;
  /** Starts a new group with a line above it. */
  group?: boolean;
  /** Why it cannot be used right now. The item stays readable but does nothing. */
  blocked?: string;
  items?: MenuItem[];
  run?: () => void;
};
export type MenuProps = { items: MenuItem[]; anchor: DOMRect; label: string; showAim?: boolean; onClose: (refocus: boolean) => void };
export type TegelMenuProps = { room?: string; tiles?: number; onAction?: (action: string) => void };

const TYPE = { fontFamily: "'Anek Latin', 'Trebuchet MS', Arial, sans-serif" };
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#10241D]";
type Point = [number, number];

const inTriangle = ([x, y]: Point, [a, b, c]: Point[]) => {
  const side = (p: Point, q: Point) => (x - q[0]) * (p[1] - q[1]) - (p[0] - q[0]) * (y - q[1]);
  const [one, two, three] = [side(a, b), side(b, c), side(c, a)];
  return !((one < 0 || two < 0 || three < 0) && (one > 0 || two > 0 || three > 0));
};

export function Menu({ items, anchor, label, showAim, onClose }: MenuProps) {
  /** Indexes of the open submenus, from the first level down. */
  const [path, setPath] = useState<number[]>([]);
  const [aim, setAim] = useState<Point[] | null>(null);
  const [narrow] = useState(() => innerWidth < 560);
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const apex = useRef<Point>([0, 0]);
  const wait = useRef<ReturnType<typeof setTimeout>>(undefined);
  const typed = useRef({ text: "", time: 0 });
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });

  const levels = [items];
  for (const index of path) levels.push(levels.at(-1)![index].items ?? []);
  const depth = levels.length - 1;
  const rows = (level: number) => [...(panels.current[level]?.querySelectorAll<HTMLElement>("[data-row]") ?? [])];

  useLayoutEffect(() => {
    const gap = 8;
    panels.current.slice(0, path.length + 1).forEach((panel, level) => {
      if (!panel) return;
      if (!panel.matches(":popover-open")) panel.showPopover();
      const { offsetWidth: width, offsetHeight: height } = panel;
      if (level === 0) {
        const below = innerHeight - anchor.bottom - gap >= height || anchor.top < innerHeight / 2;
        panel.style.left = `${Math.max(gap, Math.min(innerWidth - width - gap, anchor.left))}px`;
        panel.style.top = `${Math.max(gap, below ? Math.min(anchor.bottom + 2, innerHeight - height - gap) : anchor.top - height - 2)}px`;
        return;
      }
      const row = rows(level - 1)[path[level - 1]].getBoundingClientRect();
      const right = row.right + width + gap <= innerWidth;
      panel.style.left = `${right ? row.right + 2 : Math.max(gap, row.left - width - 2)}px`;
      panel.style.top = `${Math.max(gap, Math.min(innerHeight - height - gap, row.top))}px`;
    });
  }, [path, anchor]);

  useEffect(() => {
    rows(0)[0]?.focus({ preventScroll: true });
    const outside = (event: globalThis.PointerEvent) => !panels.current.some((panel) => panel?.contains(event.target as Node)) && close.current(false);
    const away = () => close.current(false);
    document.addEventListener("pointerdown", outside);
    addEventListener("resize", away);
    document.addEventListener("scroll", away);
    return () => {
      clearTimeout(wait.current);
      document.removeEventListener("pointerdown", outside);
      removeEventListener("resize", away);
      document.removeEventListener("scroll", away);
    };
  }, []);

  const enter = (level: number, index: number, focusInside: boolean) => {
    setPath([...path.slice(0, level), index]);
    if (focusInside) requestAnimationFrame(() => rows(narrow ? 0 : level + 1)[0]?.focus({ preventScroll: true }));
  };
  const back = (level: number) => {
    const index = path[level - 1];
    setPath(path.slice(0, level - 1));
    requestAnimationFrame(() => rows(narrow ? 0 : level - 1)[index]?.focus({ preventScroll: true }));
  };
  const start = (item: MenuItem, level: number, index: number) => {
    if (item.blocked) return;
    if (item.items) return enter(level, index, true);
    onClose(true);
    item.run?.();
  };
  const hover = (event: PointerEvent<HTMLElement>, level: number, index: number, item: MenuItem) => {
    if (event.pointerType !== "mouse" || narrow) return;
    const target = event.currentTarget;
    const point: Point = [event.clientX, event.clientY];
    const change = () => {
      setAim(null);
      target.focus({ preventScroll: true });
      if (path[level] === index) return;
      if (item.items && !item.blocked) enter(level, index, false);
      else if (path.length > level) setPath(path.slice(0, level));
    };
    clearTimeout(wait.current);
    if (path[level] === index) {
      // Remember where the pointer last was on the row that owns the open submenu.
      apex.current = point;
      return change();
    }
    const sub = path.length > level ? panels.current[level + 1]?.getBoundingClientRect() : undefined;
    if (sub) {
      const x = sub.left > apex.current[0] ? sub.left : sub.right;
      const zone: Point[] = [apex.current, [x, sub.top - 6], [x, sub.bottom + 6]];
      if (inTriangle(point, zone)) {
        // Heading for the submenu. Other rows on the way do not count, unless the pointer stops there.
        setAim(zone);
        wait.current = setTimeout(change, 320);
        return;
      }
    }
    change();
  };
  const keys = (event: KeyboardEvent, level: number) => {
    const list = rows(narrow ? 0 : level);
    const at = list.indexOf(document.activeElement as HTMLElement);
    const item = levels[level][at];
    const focus = (index: number) => list[(index + list.length) % list.length]?.focus();
    const act = {
      ArrowDown: () => focus(at + 1),
      ArrowUp: () => focus(at < 0 ? -1 : at - 1),
      Home: () => focus(0),
      End: () => focus(-1),
      ArrowRight: () => item?.items && !item.blocked && enter(level, at, true),
      ArrowLeft: () => level && back(level),
      Escape: () => (level ? back(level) : onClose(true)),
      Tab: () => onClose(true),
    }[event.key as "Tab"];
    if (act) {
      event.preventDefault();
      event.stopPropagation();
      setAim(null);
      return act();
    }
    if (event.key.length !== 1 || event.key === " " || event.ctrlKey || event.metaKey) return;
    const now = event.timeStamp;
    typed.current = { text: (now - typed.current.time < 600 ? typed.current.text : "") + event.key.toLowerCase(), time: now };
    const wanted = typed.current.text;
    const start = wanted.length > 1 ? at : at + 1;
    const hit = levels[level].findIndex((_, i) => levels[level][(start + i) % levels[level].length].label.toLowerCase().startsWith(wanted));
    if (hit >= 0) focus(start + hit);
  };

  const panel = (level: number, slot: number) => (
    <div
      key={slot}
      ref={(node) => {
        panels.current[slot] = node;
      }}
      popover="manual"
      role="menu"
      aria-label={level ? levels[level - 1][path[level - 1]].label : label}
      style={TYPE}
      onKeyDown={(event) => keys(event, level)}
      onContextMenu={(event) => event.preventDefault()}
      className="fixed inset-auto m-0 max-h-[calc(100vh-16px)] w-[290px] overflow-y-auto border-0 bg-white p-0 text-[#10241D] shadow-[0_14px_40px_#10241D59]"
    >
      {narrow && level > 0 && (
        <button type="button" onClick={() => back(level)} className="flex h-13 w-full items-center gap-3 bg-[#14523F] px-4 text-left text-[18px] font-semibold text-white outline-none focus-visible:bg-[#10241D]">
          <svg viewBox="0 0 12 12" className="size-3.5" aria-hidden="true">
            <path d="M8 1L3 6L8 11" stroke="currentColor" strokeWidth="2.2" fill="none" />
          </svg>
          {levels[level - 1][path[level - 1]].label}
        </button>
      )}
      {levels[level].map((item, i) => (
        <Fragment key={item.label}>
          {item.group && <div role="separator" className="h-1 bg-[#D5E6B8]" />}
          <button
            type="button"
            data-row
            tabIndex={-1}
            role={item.checked === undefined ? "menuitem" : "menuitemcheckbox"}
            aria-checked={item.checked}
            aria-haspopup={item.items ? "menu" : undefined}
            aria-expanded={item.items ? path[level] === i : undefined}
            aria-disabled={item.blocked ? true : undefined}
            onPointerMove={(event) => hover(event, level, i, item)}
            onClick={() => start(item, level, i)}
            className={`flex min-h-13 w-full items-center gap-3 px-4 text-left text-[18px] leading-5 outline-none aria-disabled:cursor-not-allowed ${
              item.danger ? "text-[#B3202C] focus:bg-[#B3202C] focus:text-white" : item.blocked ? "focus:bg-[#EDF3E1]" : `focus:bg-[#14523F] focus:text-white ${path[level] === i ? "bg-[#D5E6B8]" : ""}`
            }`}
          >
            {item.art && <span className="-ml-4 size-13 shrink-0">{item.art}</span>}
            {item.checked !== undefined && (
              <span className="grid size-5 shrink-0 place-items-center border-2 border-current">{item.checked && <i className="size-2.5 bg-current" />}</span>
            )}
            <span className="min-w-0 flex-1 py-2">
              <span className="block font-semibold">{item.label}</span>
              {item.blocked && <span className="mt-0.5 block text-[15px] leading-5">{item.blocked}</span>}
            </span>
            {item.keys && <kbd className="font-[inherit] text-[16px]">{item.keys}</kbd>}
            {item.items && (
              <svg viewBox="0 0 12 12" className="size-3.5 shrink-0" aria-hidden="true">
                <path d="M4 1L9 6L4 11" stroke="currentColor" strokeWidth="2.2" fill="none" />
              </svg>
            )}
          </button>
        </Fragment>
      ))}
      {slot === depth && showAim && aim && (
        <svg className="pointer-events-none fixed inset-0 z-10 h-screen w-screen" aria-hidden="true">
          <polygon points={aim.map((point) => point.join()).join(" ")} fill="#F4A3B5" fillOpacity="0.72" stroke="#10241D" strokeWidth="2" />
        </svg>
      )}
    </div>
  );
  return <>{narrow ? panel(depth, 0) : levels.map((_, level) => panel(level, level))}</>;
}

const PATTERNS = [
  ["Melati", "#14523F", "#F4A3B5", "M20 20Q11 10 20 1Q29 10 20 20Q30 11 39 20Q30 29 20 20Q29 30 20 39Q11 30 20 20Q10 29 1 20Q10 11 20 20Z"],
  ["Bintang", "#D5E6B8", "#14523F", "M20 2L25.3 7.2H32.8V14.7L38 20L32.8 25.3V32.8H25.3L20 38L14.7 32.8H7.2V25.3L2 20L7.2 14.7V7.2H14.7Z"],
  ["Ceplok", "#FFFFFF", "#14523F", "M0 0Q20 0 20 20Q0 20 0 0ZM40 0Q40 20 20 20Q20 0 40 0ZM40 40Q20 40 20 20Q40 20 40 40ZM0 40Q0 20 20 20Q20 40 0 40Z"],
  ["Papan", "#FFFFFF", "#10241D", "M0 0H20V20H0ZM20 20H40V40H20Z"],
] as const;
const STAGES = ["Waiting", "Pressing", "Curing in water", "Packed"];

function Tile({ index, className }: { index: number; className: string }) {
  return (
    <svg viewBox="0 0 40 40" className={`block ${className}`} style={{ background: PATTERNS[index][1] }} aria-hidden="true">
      <path d={PATTERNS[index][3]} fill={PATTERNS[index][2]} />
    </svg>
  );
}

export default function TegelMenu({ room = "Veranda floor", tiles = 330, onAction }: TegelMenuProps) {
  const [anchor, setAnchor] = useState<DOMRect | null>(null);
  const [pattern, setPattern] = useState(0);
  const [stage, setStage] = useState(1);
  const [pinned, setPinned] = useState(true);
  const [showAim, setShowAim] = useState(true);
  const [said, setSaid] = useState("");
  const [cancelled, setCancelled] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();

  const say = (text: string) => {
    setSaid(text);
    onAction?.(text);
  };
  const items: MenuItem[] = [
    { label: "Copy order number", keys: "0412", run: () => (void navigator.clipboard?.writeText("0412").catch(() => {}), say("0412 copied")) },
    { label: "Move to", items: STAGES.map((name, i) => ({ label: name, checked: i === stage, run: () => (setStage(i), say(`Moved to ${name.toLowerCase()}`)) })) },
    {
      label: "Change pattern",
      items: PATTERNS.map(([name], i) => ({ label: name, art: <Tile index={i} className="size-full" />, run: () => (setPattern(i), say(`Now laid in ${name}`)) })),
    },
    {
      label: "Print",
      items: [
        { label: "Box labels", run: () => say(`${Math.ceil(tiles / 25)} box labels sent to the printer`) },
        { label: "Packing list", run: () => say("Packing list sent to the printer") },
        { label: "Invoice", blocked: stage < 3 ? "Ready once the tiles are packed" : undefined, run: () => say("Invoice sent to the printer") },
      ],
    },
    { label: "Keep at the top", checked: pinned, run: () => (setPinned(!pinned), say(pinned ? "No longer kept at the top" : "Kept at the top")) },
    { label: cancelled ? "Bring the order back" : "Cancel order", danger: !cancelled, group: true, run: () => (setCancelled(!cancelled), say(cancelled ? "The order is back" : "Order cancelled")) },
  ];
  const openAt = (rect: DOMRect) => setAnchor(rect);

  return (
    <section style={TYPE} className="@container w-full bg-[#F4A3B5] text-[#10241D]">
      <div className="p-5 @2xl:p-9">
        <div
          onContextMenu={(event) => {
            event.preventDefault();
            openAt(new DOMRect(event.clientX, event.clientY, 0, 0));
          }}
          className="grid bg-white @xl:grid-cols-[280px_1fr]"
        >
          <div className={`grid grid-cols-4 gap-0.5 bg-white @xl:grid-cols-2 ${cancelled ? "opacity-40" : ""}`}>
            {Array.from({ length: 4 }, (_, i) => (
              <Tile key={i} index={pattern} className="w-full" />
            ))}
          </div>
          <div className="flex flex-col items-start p-5">
            <h2 className="text-[34px] leading-[1.05] font-bold tracking-[-0.01em]">{room}</h2>
            <p className="mt-2 text-[18px] leading-7">
              {tiles} tiles of {PATTERNS[pattern][0]}
              <br />
              {cancelled ? "Cancelled" : STAGES[stage]}
              {pinned && ", kept at the top"}
            </p>
            <button
              ref={trigger}
              type="button"
              aria-haspopup="menu"
              aria-expanded={anchor !== null}
              onPointerDown={(event) => anchor && event.stopPropagation()}
              onClick={() => (anchor ? setAnchor(null) : openAt(trigger.current!.getBoundingClientRect()))}
              onKeyDown={(event) => {
                if (event.key !== "ArrowDown") return;
                event.preventDefault();
                openAt(trigger.current!.getBoundingClientRect());
              }}
              className={`mt-5 flex h-14 @xl:mt-auto items-center gap-3 px-5 text-[20px] font-semibold text-white ${anchor ? "bg-[#10241D]" : "bg-[#14523F] hover:bg-[#10241D]"} ${FOCUS}`}
            >
              Order actions
              <svg viewBox="0 0 12 12" className={`size-3.5 transition-transform motion-reduce:transition-none ${anchor ? "rotate-180" : ""}`} aria-hidden="true">
                <path d="M1 4L6 9L11 4" stroke="currentColor" strokeWidth="2.2" fill="none" />
              </svg>
            </button>
          </div>
        </div>
        <p role="status" className="mt-4 min-h-6 text-[18px] leading-6 font-semibold">
          {said || <span className="pointer-coarse:hidden">Right-click the order for the same menu.</span>}
        </p>
        <label className="mt-2 flex min-h-11 w-fit cursor-pointer items-center gap-3 text-[17px] pointer-coarse:hidden">
          <input
            type="checkbox"
            checked={showAim}
            onChange={(event) => setShowAim(event.target.checked)}
            className={`size-6 cursor-pointer appearance-none border-2 border-[#10241D] bg-white checked:bg-[#10241D] checked:shadow-[inset_0_0_0_4px_#fff] ${FOCUS}`}
          />
          Draw the area where the mouse may cut the corner
        </label>
      </div>
      {anchor && (
        <Menu
          key={`${id}-${anchor.x}-${anchor.y}`}
          items={items}
          anchor={anchor}
          label="Order actions"
          showAim={showAim}
          onClose={(refocus) => {
            setAnchor(null);
            if (refocus) trigger.current?.focus();
          }}
        />
      )}
    </section>
  );
}
