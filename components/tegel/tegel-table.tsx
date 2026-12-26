// Tegel Table: ten thousand rows that scroll like ten, because only the visible ones exist. Sort by several
// columns, drag down the boxes to select, resize columns, and filter with plain conditions such as "stock < 50".
import { useDeferredValue, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

export type StockRow = { id: number; code: string; pattern: string; shelf: string; stock: number; price: number };
export type TegelTableProps = { title?: string; rows?: StockRow[]; onSelect?: (rows: StockRow[]) => void };
type Key = "code" | "pattern" | "shelf" | "stock" | "price";
type Sort = { key: Key; down: boolean };

const TYPE = { fontFamily: "'Anek Latin', 'Trebuchet MS', Arial, sans-serif" };
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-[-3px] focus-visible:outline-[#10241D]";
const ROW = 44;
const VIEW = ROW * 8;
const BOX = 52;
const COLUMNS: { key: Key; name: string; width: number; number?: boolean }[] = [
  { key: "code", name: "Code", width: 112 },
  { key: "pattern", name: "Pattern", width: 190 },
  { key: "shelf", name: "Shelf", width: 96 },
  { key: "stock", name: "Stock", width: 104, number: true },
  { key: "price", name: "Price", width: 120, number: true },
];
const INKS: Record<string, [string, string]> = { green: ["#14523F", "#D5E6B8"], pink: ["#F4A3B5", "#14523F"], leaf: ["#D5E6B8", "#14523F"], white: ["#FFFFFF", "#14523F"], black: ["#10241D", "#F4A3B5"] };
const number = (value: number) => value.toLocaleString("id-ID");

/** Made-up stock for trying the table. The same rows every time. */
const makeRows = (count: number): StockRow[] => {
  let seed = 7;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const names = ["Melati", "Bintang", "Ceplok", "Wajik", "Kipas", "Ombak", "Teratai", "Tumpal", "Papan", "Cengkih", "Lurik", "Sisik"];
  const inks = Object.keys(INKS);
  return Array.from({ length: count }, (_, id) => ({
    id,
    code: `T${String(id + 1).padStart(5, "0")}`,
    pattern: `${names[Math.floor(random() * names.length)]} ${inks[Math.floor(random() * inks.length)]}`,
    shelf: `${"ABCDEFGH"[Math.floor(random() * 8)]}-${1 + Math.floor(random() * 24)}`,
    stock: Math.floor(random() ** 2 * 900),
    price: 18_000 + Math.floor(random() * 90) * 500,
  }));
};

/** Reads "melati stock < 50 price >= 30rb". Words search the text, conditions compare numbers. */
function reader(text: string): (row: StockRow) => boolean {
  const tests: ((row: StockRow) => boolean)[] = [];
  const words = text
    .toLowerCase()
    .replace(/(stock|price)\s*(<=|>=|<|>|=)\s*([\d.]+)\s*(rb|k)?/g, (_, key: "stock" | "price", sign: string, value: string, unit?: string) => {
      const limit = +value.replaceAll(".", "") * (unit ? 1000 : 1);
      tests.push((row) => (sign === "<" ? row[key] < limit : sign === ">" ? row[key] > limit : sign === "<=" ? row[key] <= limit : sign === ">=" ? row[key] >= limit : row[key] === limit));
      return " ";
    })
    .split(/\s+/)
    .filter(Boolean);
  return (row) => tests.every((test) => test(row)) && words.every((word) => row.pattern.toLowerCase().includes(word) || row.code.toLowerCase().includes(word) || row.shelf.toLowerCase().startsWith(word));
}

export default function TegelTable({ title = "Sample stock", rows: given, onSelect }: TegelTableProps) {
  const [sample] = useState(() => (given ? [] : makeRows(10_000)));
  const rows = given ?? sample;
  const [text, setText] = useState("");
  const query = useDeferredValue(text);
  const [sorts, setSorts] = useState<Sort[]>([]);
  const [widths, setWidths] = useState(() => COLUMNS.map((column) => column.width));
  const [chosen, setChosen] = useState<ReadonlySet<number>>(new Set());
  const [first, setFirst] = useState(0);
  const [room, setRoom] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const paint = useRef<{ from: number; on: boolean; before: ReadonlySet<number> } | null>(null);
  const pull = useRef<{ x: number; width: number; column: number } | null>(null);
  const anchor = useRef(0);
  const id = useId();

  const list = useMemo(() => {
    const found = query.trim() ? rows.filter(reader(query)) : rows;
    if (!sorts.length) return found;
    return [...found].sort((a, b) => {
      for (const { key, down } of sorts) {
        const [x, y] = [a[key], b[key]];
        const order = typeof x === "number" ? x - (y as number) : key === "shelf" ? x.localeCompare(y as string, "en", { numeric: true }) : x < y ? -1 : x > y ? 1 : 0;
        if (order) return down ? -order : order;
      }
      return a.id - b.id;
    });
  }, [rows, query, sorts]);

  useLayoutEffect(() => {
    const node = scroller.current!;
    const observer = new ResizeObserver(() => setRoom(node.clientWidth));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const rewind = () => {
    scroller.current!.scrollTop = 0;
    setFirst(0);
  };

  const select = (next: ReadonlySet<number>) => {
    setChosen(next);
    onSelect?.(rows.filter((row) => next.has(row.id)));
  };
  const stretch = (from: number, to: number, on: boolean, before: ReadonlySet<number>) => {
    const next = new Set(before);
    for (let i = Math.min(from, to); i <= Math.max(from, to); i++) {
      if (on && list[i]) next.add(list[i].id);
      else if (list[i]) next.delete(list[i].id);
    }
    select(next);
  };
  const tick = (index: number, shift: boolean) => {
    const on = !chosen.has(list[index].id);
    stretch(shift ? anchor.current : index, index, shift || on, chosen);
    anchor.current = index;
  };
  const startPaint = (event: PointerEvent, index: number) => {
    if (event.button || event.pointerType !== "mouse" || event.shiftKey) return;
    paint.current = { from: index, on: !chosen.has(list[index].id), before: chosen };
    const node = scroller.current!;
    // Holding the pointer past the edge keeps scrolling, so a selection can be longer than the window.
    let y = event.clientY;
    let timer = 0;
    const apply = () => {
      const box = node.getBoundingClientRect();
      const inside = Math.max(ROW, Math.min(box.height - 1, y - box.top));
      const hold = paint.current;
      if (hold) stretch(hold.from, Math.min(list.length - 1, Math.floor((node.scrollTop + inside - ROW) / ROW)), hold.on, hold.before);
    };
    const roll = () => {
      const box = node.getBoundingClientRect();
      const past = y > box.bottom ? y - box.bottom : y < box.top + ROW ? y - box.top - ROW : 0;
      if (past) {
        node.scrollTop += past / 4;
        apply();
      }
      timer = requestAnimationFrame(roll);
    };
    const move = (next: globalThis.PointerEvent) => {
      y = next.clientY;
      apply();
    };
    const end = () => {
      cancelAnimationFrame(timer);
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", end);
      paint.current = null;
      anchor.current = index;
    };
    addEventListener("pointermove", move);
    addEventListener("pointerup", end);
    timer = requestAnimationFrame(roll);
    apply();
  };
  const sort = (key: Key, add: boolean) => {
    rewind();
    const now = sorts.find((item) => item.key === key);
    const next: Sort[] = !now ? [{ key, down: false }] : now.down ? [] : [{ key, down: true }];
    setSorts(add ? (now ? sorts.flatMap((item) => (item === now ? next : item)) : [...sorts, ...next]) : next);
  };
  const resize = (column: number, width: number) => setWidths((now) => now.map((old, i) => (i === column ? Math.max(72, Math.min(420, width)) : old)));
  /** Fits a column to the longest text among the rows on screen. */
  const fit = (column: number) => {
    const cells = scroller.current!.querySelectorAll<HTMLElement>(`[data-cell="${column}"]`);
    resize(column, Math.max(...Array.from(cells, (cell) => cell.scrollWidth), 60) + 14);
  };
  const keys = (event: KeyboardEvent, index: number) => {
    const next = { ArrowDown: index + 1, ArrowUp: index - 1, PageDown: index + 7, PageUp: index - 7, Home: 0, End: list.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const to = Math.max(0, Math.min(list.length - 1, next));
    const node = scroller.current!;
    if (to * ROW < node.scrollTop) node.scrollTop = to * ROW;
    if ((to + 2) * ROW > node.scrollTop + VIEW + ROW) node.scrollTop = (to + 1) * ROW - VIEW;
    setFirst(Math.floor(node.scrollTop / ROW));
    if (event.shiftKey) stretch(anchor.current, to, true, chosen);
    else anchor.current = to;
    setTimeout(() => node.querySelector<HTMLElement>(`[data-box="${to}"]`)?.focus({ preventScroll: true }));
  };

  const natural = BOX + widths.reduce((sum, width) => sum + width, 0);
  const spare = Math.max(0, room - natural);
  const across = widths.map((width, i) => (i === 1 ? width + spare : width));
  const grid = { gridTemplateColumns: `${BOX}px ${across.map((width) => `${width}px`).join(" ")}` };
  const from = Math.max(0, first - 4);
  const visible = list.slice(from, first + 14);
  const picked = useMemo(() => rows.filter((row) => chosen.has(row.id)), [rows, chosen]);
  const every = list.length > 0 && list.every((row) => chosen.has(row.id));
  const tiles = picked.reduce((sum, row) => sum + row.stock, 0);
  const worth = picked.reduce((sum, row) => sum + row.stock * row.price, 0);
  const box = `block size-6 border-2 border-[#14523F]`;
  const check = (
    <svg viewBox="0 0 12 12" className="size-full bg-[#14523F]" aria-hidden="true">
      <path d="M2 6.5L5 9.5L10 2.5" stroke="#fff" strokeWidth="2" fill="none" />
    </svg>
  );

  return (
    <section style={TYPE} className="@container w-full bg-white text-[#10241D]">
      <div className="p-5 @2xl:p-8">
        <div className="grid items-end gap-x-6 gap-y-3 @2xl:grid-cols-[1fr_350px]">
          <div>
            <h2 className="text-[clamp(30px,6cqw,42px)] leading-[1.04] font-bold tracking-[-0.015em]">{title}</h2>
            <p role="status" className="mt-1 text-[17px] leading-6 tabular-nums">
              {list.length === rows.length ? `${number(rows.length)} rows` : `${number(list.length)} of ${number(rows.length)} rows`}
            </p>
          </div>
          <label className="block text-[16px] leading-5">
            Filter
            <input
              type="search"
              value={text}
              placeholder="melati stock < 50 price > 30rb"
              onChange={(event) => {
                setText(event.target.value);
                rewind();
              }}
              className="mt-1 block h-12 w-full bg-[#EDF3E1] px-3 text-[18px] outline-none placeholder:text-[#4A5C54] focus-visible:shadow-[inset_0_0_0_3px_#14523F]"
            />
          </label>
        </div>

        <div
          ref={scroller}
          onScroll={(event) => setFirst(Math.floor(event.currentTarget.scrollTop / ROW))}
          className="relative mt-4 overflow-auto overscroll-contain"
          style={{ height: VIEW + ROW }}
        >
          <div role="table" aria-label={title} aria-rowcount={list.length + 1} style={{ width: Math.max(natural, room || natural) }}>
            <div role="row" aria-rowindex={1} className="sticky top-0 z-20 grid bg-[#14523F] text-white" style={{ ...grid, height: ROW }}>
              <div role="columnheader" className="sticky left-0 z-10 bg-[#14523F]">
                <button
                  type="button"
                  role="checkbox"
                  aria-label="Select every row in this list"
                  aria-checked={every ? true : list.some((row) => chosen.has(row.id)) ? "mixed" : false}
                  onClick={() => select(every ? new Set() : new Set([...chosen, ...list.map((row) => row.id)]))}
                  className={`grid h-11 w-[52px] place-items-center ${FOCUS} focus-visible:outline-[#F4A3B5]`}
                >
                  <span className="grid size-6 place-items-center border-2 border-white bg-white">{every ? check : list.some((row) => chosen.has(row.id)) && <i className="h-1 w-3 bg-[#14523F]" />}</span>
                </button>
              </div>
              {COLUMNS.map((column, i) => {
                const rank = sorts.findIndex((item) => item.key === column.key);
                const now = sorts[rank];
                return (
                  <div key={column.key} role="columnheader" aria-sort={now ? (now.down ? "descending" : "ascending") : "none"} className="relative flex">
                    <button
                      type="button"
                      title="Shift and click to sort by more than one column"
                      onClick={(event) => sort(column.key, event.shiftKey)}
                      className={`flex h-11 min-w-0 flex-1 items-center gap-2 px-3 text-[17px] font-semibold hover:bg-[#10241D] ${column.number ? "flex-row-reverse text-right" : ""} ${FOCUS} focus-visible:outline-[#F4A3B5]`}
                    >
                      {column.name}
                      {now && (
                        <span className="flex items-center gap-1 text-[#F4A3B5]">
                          <svg viewBox="0 0 10 10" className={`size-3 ${now.down ? "rotate-180" : ""}`} aria-hidden="true">
                            <path d="M5 1L9 9H1Z" fill="currentColor" />
                          </svg>
                          {sorts.length > 1 && <span className="text-[15px]">{rank + 1}</span>}
                        </span>
                      )}
                    </button>
                    <div
                      role="separator"
                      aria-orientation="vertical"
                      aria-label={`${column.name} column width`}
                      aria-valuenow={Math.round(across[i])}
                      aria-valuemin={72}
                      aria-valuemax={420}
                      tabIndex={0}
                      onPointerDown={(event) => {
                        event.currentTarget.setPointerCapture(event.pointerId);
                        pull.current = { x: event.clientX, width: across[i], column: i };
                      }}
                      onPointerMove={(event) => pull.current && resize(pull.current.column, pull.current.width + event.clientX - pull.current.x)}
                      onPointerUp={() => (pull.current = null)}
                      onDoubleClick={() => fit(i)}
                      onKeyDown={(event) => {
                        const step = { ArrowLeft: -12, ArrowRight: 12 }[event.key];
                        if (!step) return;
                        event.preventDefault();
                        resize(i, across[i] + step);
                      }}
                      className={`absolute inset-y-0 right-0 z-10 w-3 cursor-col-resize touch-none after:absolute after:inset-y-2 after:right-0 after:w-0.5 after:bg-[#D5E6B8]/60 hover:after:bg-[#F4A3B5] ${FOCUS} focus-visible:outline-[#F4A3B5]`}
                    />
                  </div>
                );
              })}
            </div>
            <div role="rowgroup" className="relative" style={{ height: list.length * ROW }}>
              {visible.map((row, i) => {
                const index = from + i;
                const on = chosen.has(row.id);
                const [name, ink] = row.pattern.split(" ");
                const [base, top] = INKS[ink] ?? INKS.white;
                const shade = on ? "bg-[#F4A3B5]" : index % 2 ? "bg-[#EDF3E1]" : "bg-white";
                return (
                  <div key={row.id} role="row" aria-rowindex={index + 2} aria-selected={on} className={`absolute inset-x-0 grid items-center text-[17px] tabular-nums ${shade}`} style={{ ...grid, height: ROW, top: index * ROW }}>
                    <div role="cell" className={`sticky left-0 z-10 ${shade}`}>
                      <button
                        type="button"
                        role="checkbox"
                        data-box={index}
                        aria-checked={on}
                        aria-label={`Select ${row.code}`}
                        tabIndex={index === Math.max(first, 0) ? 0 : -1}
                        onPointerDown={(event) => startPaint(event, index)}
                        onClick={(event) => (event.detail === 0 || event.shiftKey || (event.nativeEvent as globalThis.PointerEvent).pointerType !== "mouse") && tick(index, event.shiftKey)}
                        onKeyDown={(event) => keys(event, index)}
                        className={`grid h-11 w-[52px] cursor-pointer place-items-center select-none ${FOCUS}`}
                      >
                        <span className={`${box} bg-white`}>{on && check}</span>
                      </button>
                    </div>
                    <span role="cell" data-cell={0} className="truncate px-3">{row.code}</span>
                    <span role="cell" data-cell={1} className="flex items-center gap-2.5 truncate px-3">
                      <svg viewBox="0 0 20 20" className="size-7 shrink-0 border border-[#14523F]" style={{ background: base }} aria-hidden="true">
                        <path d="M10 2L18 10L10 18L2 10Z" fill={top} />
                      </svg>
                      <span className="truncate font-semibold">
                        {name} <span className="font-normal">{ink}</span>
                      </span>
                    </span>
                    <span role="cell" data-cell={2} className="truncate px-3">{row.shelf}</span>
                    <span role="cell" data-cell={3} className="truncate px-3 text-right">{number(row.stock)}</span>
                    <span role="cell" data-cell={4} className="truncate px-3 text-right">{number(row.price)}</span>
                  </div>
                );
              })}
            </div>
          </div>
          {!list.length && (
            <p className="absolute inset-x-0 top-16 px-4 text-[18px] leading-6">
              No row fits "{text.trim()}".{" "}
              <button type="button" onClick={() => setText("")} className={`min-h-11 font-semibold underline decoration-2 underline-offset-4 ${FOCUS}`}>
                Clear the filter
              </button>
            </p>
          )}
        </div>

        <div className={`flex min-h-16 flex-wrap items-center justify-between gap-x-6 px-4 py-2 text-[18px] leading-6 tabular-nums ${picked.length ? "bg-[#F4A3B5]" : "bg-[#D5E6B8]"}`}>
          <p id={`${id}-sum`} role="status">
            {picked.length ? (
              <>
                <b className="font-semibold">{number(picked.length)} selected.</b> {number(tiles)} tiles worth Rp{number(worth)}
              </>
            ) : (
              "Drag down the boxes to select several rows at once."
            )}
          </p>
          {picked.length > 0 && (
            <button type="button" onClick={() => select(new Set())} className={`h-11 bg-white px-4 font-semibold hover:bg-[#D5E6B8] ${FOCUS}`}>
              Clear
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
