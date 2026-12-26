// Tegel Command: one bar for everything. Search orders, run commands, step into a second question without losing
// your place, and get a tile count by typing the size of a room. It works on the board behind it.
import { useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type BoardOrder = { id: string; room: string; tiles: number; stage: number };
export type TegelCommandProps = { orders?: BoardOrder[]; stages?: string[]; onChange?: (orders: BoardOrder[]) => void };
type Entry = { key: string; group: string; label: string; hint?: string; words?: string; page?: string; run?: () => string | void };
type Hit = Entry & { cost: number; marks: number[] };

const TYPE = { fontFamily: "'Anek Latin', 'Trebuchet MS', Arial, sans-serif" };
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#F4A3B5]";
const STAGES = ["Waiting", "Pressing", "Packed"];
const ORDERS: BoardOrder[] = [
  { id: "0412", room: "Veranda", tiles: 330, stage: 0 },
  { id: "0415", room: "Kitchen wall", tiles: 120, stage: 1 },
  { id: "0419", room: "Bathroom", tiles: 96, stage: 0 },
  { id: "0421", room: "Front steps", tiles: 48, stage: 2 },
  { id: "0424", room: "Living room", tiles: 440, stage: 1 },
  { id: "0426", room: "Hallway", tiles: 165, stage: 0 },
];

/** Letters in order, with a bonus for the start of words. Returns null when a letter is missing. */
function fuzzy(query: string, text: string): { cost: number; marks: number[] } | null {
  if (!query) return { cost: 0, marks: [] };
  const line = text.toLowerCase();
  const whole = line.indexOf(query);
  if (whole >= 0) return { cost: whole === 0 || line[whole - 1] === " " ? 0 : 2, marks: Array.from(query, (_, i) => whole + i) };
  const marks: number[] = [];
  let cost = 4;
  let from = 0;
  for (const letter of query.replace(/\s/g, "")) {
    const start = line.indexOf(` ${letter}`, Math.max(0, from - 1));
    const next = line.indexOf(letter, from);
    if (next < 0) return null;
    const at = start >= 0 && next !== from && start + 1 >= from ? start + 1 : next;
    cost += at === from ? 0 : line[at - 1] === " " ? 0.5 : 2;
    marks.push(at);
    from = at + 1;
  }
  return cost > 4 + query.length ? null : { cost, marks };
}

/** "3 x 4", "3x4 m" and "12 m2" all describe a floor. */
function floor(text: string) {
  const number = (value: string) => +value.replace(",", ".");
  const sides = /^(\d+(?:[.,]\d+)?)\s*(?:m\s*)?[x×*]\s*(\d+(?:[.,]\d+)?)\s*m?$/i.exec(text.trim());
  const area = /^(\d+(?:[.,]\d+)?)\s*m(?:2|²|eter)?$/i.exec(text.trim());
  const size = sides ? number(sides[1]) * number(sides[2]) : area ? number(area[1]) : 0;
  return size > 0 && size < 1e5 ? { size, tiles: Math.ceil(size * 25), spare: Math.ceil(size * 27.5) } : null;
}

const marked = (text: string, marks: number[]): ReactNode =>
  [...text].map((letter, i) => (marks.includes(i) ? <b key={i} className="bg-[#F4A3B5] font-semibold text-[#10241D]">{letter}</b> : letter));

export default function TegelCommand({ orders: given = ORDERS, stages = STAGES, onChange }: TegelCommandProps) {
  const [orders, setOrders] = useState(given);
  const [only, setOnly] = useState<number | null>(null);
  const [lit, setLit] = useState("");
  const [text, setText] = useState("");
  /** The question being answered, such as "move:0412", or "" for the first page. */
  const [page, setPage] = useState("");
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(0);
  const [recent, setRecent] = useState<string[]>([]);
  const [said, setSaid] = useState("");
  const root = useRef<HTMLElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const id = useId();

  const subject = orders.find((order) => order.id === page.split(":")[1]);
  const change = useCallback(
    (next: BoardOrder[]) => {
      setOrders(next);
      onChange?.(next);
    },
    [onChange],
  );

  const hits = useMemo<Hit[]>(() => {
    const move = (order: BoardOrder, stage: number) => () => {
      change(orders.map((other) => (other === order ? { ...order, stage } : other)));
      setLit(order.id);
      return `${order.room} moved to ${stages[stage].toLowerCase()}`;
    };
    let entries: Entry[];
    if (page.startsWith("order") && subject)
      entries = [
        ...stages.flatMap((name, i) => (i === subject.stage ? [] : [{ key: `to-${i}`, group: subject.room, label: `Move to ${name.toLowerCase()}`, run: move(subject, i) }])),
        { key: "copy", group: subject.room, label: "Copy the order number", hint: subject.id, run: () => (void navigator.clipboard?.writeText(subject.id).catch(() => {}), `${subject.id} copied`) },
        { key: "remove", group: subject.room, label: "Take it off the board", run: () => (change(orders.filter((order) => order !== subject)), `${subject.room} is off the board`) },
      ];
    else if (page === "move") entries = orders.map((order) => ({ key: `pick-${order.id}`, group: "Which order?", label: order.room, hint: stages[order.stage], words: order.id, page: `order:${order.id}` }));
    else
      entries = [
        ...orders.map((order) => ({ key: `order-${order.id}`, group: "Orders", label: order.room, hint: `${order.tiles} tiles, ${stages[order.stage].toLowerCase()}`, words: order.id, page: `order:${order.id}` })),
        { key: "move", group: "Commands", label: "Move an order", page: "move" },
        ...stages.map((name, i) => ({ key: `only-${i}`, group: "Commands", label: `Show only ${name.toLowerCase()}`, run: () => (setOnly(i), `Showing only ${name.toLowerCase()}`) })),
        { key: "all", group: "Commands", label: "Show the whole board", run: () => (setOnly(null), "Showing the whole board") },
        { key: "big", group: "Commands", label: "Put the biggest orders first", run: () => (change([...orders].sort((a, b) => b.tiles - a.tiles)), "Biggest orders first") },
      ];
    const query = text.trim().toLowerCase();
    const found = entries.flatMap((entry) => {
      const label = fuzzy(query, entry.label);
      if (label) return [{ ...entry, ...label }];
      const words = entry.words && fuzzy(query, entry.words);
      return words ? [{ ...entry, cost: words.cost + 1, marks: [] }] : [];
    });
    const size = page ? null : floor(text);
    const answer: Hit[] = size
      ? [{ key: "floor", group: "Answer", label: `${size.tiles} tiles, or ${size.spare} with spare`, hint: `${Math.round(size.size * 100) / 100} m²`, cost: -1, marks: [], run: () => (void navigator.clipboard?.writeText(String(size.spare)).catch(() => {}), `${size.spare} copied`) }]
      : [];
    const sorted = query ? found.sort((a, b) => a.cost - b.cost) : found;
    if (query || page) return [...answer, ...sorted];
    // With nothing typed, what you used last comes first.
    const again = recent.flatMap((key) => sorted.find((entry) => entry.key === key) ?? []).map((entry) => ({ ...entry, group: "Used last" }));
    return [...again, ...sorted.filter((entry) => !recent.includes(entry.key))];
  }, [text, page, orders, stages, recent, subject, change]);

  useEffect(() => {
    const keys = (event: globalThis.KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k") return;
      if (root.current?.closest("[inert]")) return;
      event.preventDefault();
      input.current?.focus();
      input.current?.select();
      setOpen(true);
    };
    addEventListener("keydown", keys);
    return () => removeEventListener("keydown", keys);
  }, []);
  useEffect(() => {
    if (open) document.getElementById(`${id}-${at}`)?.scrollIntoView({ block: "nearest" });
  }, [at, open, id]);

  const go = (next: string) => {
    setPage(next);
    setText("");
    setAt(0);
  };
  const close = () => {
    setOpen(false);
    go("");
  };
  const start = (entry: Entry) => {
    if (!page) setRecent([entry.key, ...recent.filter((key) => key !== entry.key)].slice(0, 2));
    if (entry.page) return go(entry.page);
    setSaid(entry.run?.() ?? "");
    close();
  };
  const back = () => go(page.startsWith("order") && recent[0] === "move" ? "move" : "");
  const keys = (event: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step) {
      event.preventDefault();
      setOpen(true);
      if (hits.length) setAt((at + step + hits.length) % hits.length);
    } else if (event.key === "Enter" && open && hits[at]) {
      event.preventDefault();
      start(hits[at]);
    } else if (event.key === "Backspace" && !text && page && !event.repeat) back();
    else if (event.key === "Escape" && open) {
      event.stopPropagation();
      if (text) {
        setText("");
        setAt(0);
      } else if (page) back();
      else close();
    }
  };
  const crumb = page.startsWith("order") ? subject?.room : page === "move" ? "Move an order" : "";

  return (
    <section ref={root} style={TYPE} className="@container w-full bg-[#14523F] text-white">
      <div className="p-5 @2xl:p-9">
        <div className="relative z-10" onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && close()}>
          <div className="relative z-10 flex h-[68px] items-center gap-3 bg-white px-3 text-[#10241D] focus-within:shadow-[0_0_0_4px_#F4A3B5]">
            {crumb && (
              <button type="button" onClick={() => (back(), input.current?.focus())} aria-label={`${crumb}. Go back`} className="h-11 shrink-0 bg-[#D5E6B8] px-3 text-[18px] font-semibold hover:bg-[#F4A3B5] focus-visible:outline-3 focus-visible:outline-[#14523F]">
                {crumb}
              </button>
            )}
            <input
              ref={input}
              role="combobox"
              aria-label={crumb ? `${crumb}, choose what to do` : "Search orders and commands"}
              aria-expanded={open}
              aria-controls={`${id}-list`}
              aria-autocomplete="list"
              aria-activedescendant={open && hits[at] ? `${id}-${at}` : undefined}
              value={text}
              autoComplete="off"
              spellCheck={false}
              placeholder={crumb ? "What next?" : "Find an order, or type 3 x 4 m"}
              onChange={(event) => {
                setText(event.target.value);
                setAt(0);
                setOpen(true);
              }}
              onFocus={() => setOpen(true)}
              onClick={() => setOpen(true)}
              onKeyDown={keys}
              className="h-full min-w-0 flex-1 bg-transparent px-1 text-[22px] font-semibold outline-none placeholder:font-normal placeholder:text-[#4A5C54]"
            />
            <kbd className="hidden h-9 place-items-center bg-[#EDF3E1] px-2.5 font-[inherit] text-[16px] @md:grid">{open ? "Esc" : "Ctrl K"}</kbd>
          </div>
          {open && (
            <div
              id={`${id}-list`}
              role="listbox"
              aria-label="Results"
              onPointerDown={(event) => event.preventDefault()}
              className="absolute inset-x-0 top-full mt-0.5 max-h-[396px] overflow-y-auto overscroll-contain bg-white pb-1 text-[#10241D] shadow-[0_18px_44px_#0A2E23]"
            >
              {hits.map((entry, i) => (
                <div key={`${entry.group}-${entry.key}`} role="presentation">
                  {entry.group !== hits[i - 1]?.group && <p className="px-4 pt-3 pb-1 text-[15px] leading-5 text-[#3B4F46]">{entry.group}</p>}
                  <div
                    id={`${id}-${i}`}
                    role="option"
                    aria-selected={i === at}
                    onPointerMove={() => i !== at && setAt(i)}
                    onClick={() => start(entry)}
                    className={`flex min-h-12 cursor-pointer items-center justify-between gap-4 px-4 text-[19px] leading-6 ${i === at ? "bg-[#14523F] text-white" : ""}`}
                  >
                    <span className={entry.group === "Answer" ? "text-[24px] leading-8 font-bold tabular-nums" : ""}>{marked(entry.label, entry.marks)}</span>
                    <span className="flex shrink-0 items-center gap-3 text-[16px] tabular-nums">
                      {entry.hint}
                      {entry.page && (
                        <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
                          <path d="M4 1L9 6L4 11" stroke="currentColor" strokeWidth="2.2" fill="none" />
                        </svg>
                      )}
                    </span>
                  </div>
                </div>
              ))}
              {!hits.length && <p className="px-4 py-5 text-[18px] leading-6">Nothing matches "{text.trim()}". Try a room, an order number, or a size such as 3 x 4 m.</p>}
            </div>
          )}
        </div>

        <p role="status" className="min-h-10 pt-3 text-[17px] leading-6 text-[#D5E6B8]">
          {said}
        </p>
        <div className="grid items-start gap-0.5 @lg:grid-cols-3">
          {stages.map((name, stage) => (
            <div key={name} className={`transition-opacity motion-reduce:transition-none ${only !== null && only !== stage ? "opacity-30" : ""}`}>
              <h2 className="flex justify-between bg-[#0A2E23] px-4 py-3 text-[18px] leading-6 font-semibold">
                {name} <span className="tabular-nums">{orders.filter((order) => order.stage === stage).length}</span>
              </h2>
              <ul className="mt-0.5 grid gap-0.5 @lg:min-h-[290px] @lg:content-start">
                {orders.map(
                  (order) =>
                    order.stage === stage && (
                      <li key={order.id}>
                        <button
                          type="button"
                          onClick={() => {
                            go(`order:${order.id}`);
                            setOpen(true);
                            input.current?.focus();
                          }}
                          className={`block w-full px-4 py-3.5 text-left text-[#10241D] transition-colors ${lit === order.id ? "bg-[#F4A3B5]" : "bg-[#D5E6B8] hover:bg-white"} ${FOCUS} focus-visible:relative`}
                        >
                          <b className="block text-[21px] leading-6 font-semibold">{order.room}</b>
                          <span className="text-[17px] leading-6 tabular-nums">
                            {order.tiles} tiles, {order.id}
                          </span>
                        </button>
                      </li>
                    ),
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
