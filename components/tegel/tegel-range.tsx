// Tegel Range: a price filter where every square is one real product, so you see what you will get before
// you apply it. Arrow keys jump from product to product, so no key press is ever wasted.
import { useId, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

export type PricedItem = { name: string; price: number };
export type TegelRangeProps = {
  title?: string;
  items?: PricedItem[];
  defaultRange?: [number, number];
  onApply?: (range: [number, number], items: PricedItem[]) => void;
};
type Side = 0 | 1;

const TYPE = { fontFamily: "'Anek Latin', 'Trebuchet MS', Arial, sans-serif" };
const FOCUS = "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#10241D]";
const COLUMNS = 32;
const rupiah = (value: number) => `Rp${Math.round(value).toLocaleString("id-ID")}`;

/** Sample prices per tile: most are cheap, a few are dear. The same list every time. */
const SAMPLE: PricedItem[] = (() => {
  let seed = 11;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const names = ["Melati", "Bintang", "Ceplok", "Wajik", "Kipas", "Ombak", "Teratai", "Tumpal", "Papan", "Cengkih", "Lurik", "Sisik"];
  const tones = ["green", "pink", "white", "leaf", "black", "plain", "matt", "small", "border", "corner"];
  return Array.from({ length: 118 }, (_, i) => {
    const bell = Math.sqrt(-2 * Math.log(random())) * Math.cos(2 * Math.PI * random());
    const price = Math.round((28_000 * Math.exp(bell * 0.48)) / 500) * 500;
    return { name: `${names[i % names.length]} ${tones[Math.floor(i / names.length) % tones.length]}`, price: Math.min(99_000, Math.max(8_500, price)) };
  });
})();

export default function TegelRange({ title = "Price per tile", items = SAMPLE, defaultRange = [18_000, 42_000], onApply }: TegelRangeProps) {
  const [range, setRange] = useState(defaultRange);
  const [draft, setDraft] = useState<[string | null, string | null]>([null, null]);
  const [held, setHeld] = useState<Side | "both" | null>(null);
  const [said, setSaid] = useState("");
  const track = useRef<HTMLDivElement>(null);
  const start = useRef({ x: 0, range: defaultRange });
  const id = useId();

  const { sorted, low, high, step, columns, tallest } = useMemo(() => {
    const sorted = [...items].sort((a, b) => a.price - b.price);
    const width = Math.ceil((sorted.at(-1)!.price - sorted[0].price) / COLUMNS / 500) * 500 || 500;
    const low = Math.floor(sorted[0].price / width) * width;
    const columns: PricedItem[][] = Array.from({ length: COLUMNS }, () => []);
    for (const item of sorted) columns[Math.min(COLUMNS - 1, Math.floor((item.price - low) / width))].push(item);
    return { sorted, low, high: low + width * COLUMNS, step: 500, columns, tallest: Math.max(...columns.map((column) => column.length)) };
  }, [items]);

  const inside = sorted.filter((item) => item.price >= range[0] && item.price <= range[1]);
  const nearest = [...sorted].sort((a, b) => Math.min(Math.abs(a.price - range[0]), Math.abs(a.price - range[1])) - Math.min(Math.abs(b.price - range[0]), Math.abs(b.price - range[1])))[0];
  const clamp = (value: number) => Math.min(high, Math.max(low, value));
  const share = (value: number) => ((clamp(value) - low) / (high - low)) * 100;

  const update = (next: [number, number]) => {
    setRange(next);
    setSaid("");
  };
  const grab = (event: PointerEvent) => {
    if (event.button) return;
    const box = track.current!.getBoundingClientRect();
    const value = low + ((event.clientX - box.left) / box.width) * (high - low);
    const onBand = (event.target as Element).closest("[data-band]");
    track.current!.setPointerCapture(event.pointerId);
    start.current = { x: event.clientX, range };
    if (onBand) return setHeld("both");
    const side: Side = Math.abs(value - range[0]) < Math.abs(value - range[1]) || (value < range[0] && range[0] === range[1]) ? 0 : 1;
    setHeld(side);
    slide(side, value);
  };
  const slide = (side: Side, value: number) => {
    const next = clamp(Math.round(value / step) * step);
    const other = range[side ? 0 : 1];
    // Handles that meet trade places instead of getting stuck.
    if (side === 0 && next > other) {
      setHeld(1);
      update([other, next]);
    } else if (side === 1 && next < other) {
      setHeld(0);
      update([next, other]);
    } else update(side ? [other, next] : [next, other]);
  };
  const drag = (event: PointerEvent) => {
    if (held === null) return;
    const box = track.current!.getBoundingClientRect();
    if (held !== "both") return slide(held, low + ((event.clientX - box.left) / box.width) * (high - low));
    const [a, b] = start.current.range;
    const move = Math.round((((event.clientX - start.current.x) / box.width) * (high - low)) / step) * step;
    const safe = Math.max(low - a, Math.min(high - b, move));
    update([a + safe, b + safe]);
  };
  /** The next price that changes the result: past the product at this end, or out to the following one. */
  const jump = (side: Side, direction: 1 | -1) => {
    const prices = [...new Set(sorted.map((item) => item.price))];
    if (side === 0) {
      const next = direction > 0 ? prices.find((price) => price > (prices.find((p) => p >= range[0]) ?? high)) : prices.findLast((price) => price < range[0]);
      return next === undefined ? range[0] : Math.min(next, range[1]);
    }
    const next = direction < 0 ? prices.findLast((price) => price < (prices.findLast((p) => p <= range[1]) ?? low)) : prices.find((price) => price > range[1]);
    return next === undefined ? range[1] : Math.max(next, range[0]);
  };
  const keys = (side: Side) => (event: KeyboardEvent) => {
    const big = (high - low) / 10;
    const moves: Record<string, () => number> = {
      ArrowRight: () => jump(side, 1),
      ArrowUp: () => jump(side, 1),
      ArrowLeft: () => jump(side, -1),
      ArrowDown: () => jump(side, -1),
      PageUp: () => range[side] + big,
      PageDown: () => range[side] - big,
      Home: () => (side ? range[0] : low),
      End: () => (side ? high : range[1]),
    };
    const next = moves[event.key]?.();
    if (next === undefined) return;
    event.preventDefault();
    const value = clamp(next);
    update(side ? [range[0], Math.max(value, range[0])] : [Math.min(value, range[1]), range[1]]);
  };
  const settle = (side: Side) => {
    const typed = Number((draft[side] ?? "").replace(/\D/g, ""));
    setDraft([null, null]);
    if (draft[side] === null || !typed) return;
    const other = range[side ? 0 : 1];
    const value = clamp(typed);
    update(value <= other === (side === 0) ? (side ? [other, value] : [value, other]) : [Math.min(value, other), Math.max(value, other)]);
  };

  return (
    <section style={TYPE} className="@container w-full bg-white text-[#10241D]">
      <div className="p-5 @2xl:p-9">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <h2 className="text-[clamp(30px,6.4cqw,46px)] leading-[1.04] font-bold tracking-[-0.015em]">{title}</h2>
          <div className="flex gap-0.5">
            {([0, 1] as const).map((side) => (
              <label key={side} className="block bg-[#D5E6B8] px-3 pt-2 pb-1 text-[15px] leading-4 focus-within:bg-[#F4A3B5]">
                {side ? "To" : "From"}
                <input
                  value={draft[side] ?? rupiah(range[side])}
                  inputMode="numeric"
                  onFocus={(event) => event.target.select()}
                  onChange={(event) => setDraft(side ? [null, event.target.value] : [event.target.value, null])}
                  onBlur={() => settle(side)}
                  onKeyDown={(event) => event.key === "Enter" && event.currentTarget.blur()}
                  className="block h-9 w-[8.5ch] bg-transparent text-[22px] font-semibold tabular-nums outline-none"
                />
              </label>
            ))}
          </div>
        </div>

        <div
          ref={track}
          onPointerDown={grab}
          onPointerMove={drag}
          onPointerUp={() => setHeld(null)}
          onPointerCancel={() => setHeld(null)}
          className="relative mt-6 cursor-ew-resize touch-pan-y select-none"
        >
          <svg viewBox={`0 0 ${COLUMNS * 20} ${tallest * 20}`} className="block w-full" role="img" aria-label={`${items.length} products by price. ${inside.length} are in range.`}>
            {columns.map((column, x) =>
              column.map((item, y) => {
                const on = item.price >= range[0] && item.price <= range[1];
                return (
                  <g key={`${x}-${y}`} transform={`translate(${x * 20} ${(tallest - y - 1) * 20})`}>
                    <title>{`${item.name}, ${rupiah(item.price)}`}</title>
                    <rect width="18.6" height="18.6" x=".7" y=".7" fill={on ? "#14523F" : "#BFD29B"} className="transition-[fill] duration-150 motion-reduce:transition-none" />
                    <path d="M10 4.5L15.5 10L10 15.5L4.5 10Z" fill="#F4A3B5" className="transition-opacity duration-150 motion-reduce:transition-none" opacity={on ? 1 : 0} />
                  </g>
                );
              }),
            )}
          </svg>
          <div className="relative mt-1 h-14">
            <div className="absolute inset-x-0 top-6 h-2 bg-[#BFD29B]" />
            <div data-band className={`absolute top-3 h-8 ${held === "both" ? "cursor-grabbing" : "cursor-grab"}`} style={{ left: `${share(range[0])}%`, right: `${100 - share(range[1])}%` }}>
              <div className="absolute inset-x-0 top-3 h-2 bg-[#14523F]" />
            </div>
            {([0, 1] as const).map((side) => (
              <div
                key={side}
                role="slider"
                tabIndex={0}
                aria-label={side ? "Highest price" : "Lowest price"}
                aria-valuemin={side ? range[0] : low}
                aria-valuemax={side ? high : range[1]}
                aria-valuenow={range[side]}
                aria-valuetext={`${rupiah(range[side])}, ${inside.length} products`}
                onKeyDown={keys(side)}
                className={`absolute top-1.5 grid h-11 w-11 -translate-x-1/2 place-items-center ${FOCUS} ${held === side ? "z-10" : ""}`}
                style={{ left: `${share(range[side])}%` }}
              >
                <span className={`block h-11 w-5 border-4 border-[#14523F] transition-colors ${held === side || held === "both" ? "bg-[#F4A3B5]" : "bg-white"}`} />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-1 flex justify-between text-[15px] leading-5 tabular-nums" aria-hidden="true">
          <span>{rupiah(low)}</span>
          <span>One square is one tile design</span>
          <span>{rupiah(high)}</span>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          {inside.length ? (
            <button
              type="button"
              onClick={() => {
                onApply?.(range, inside);
                setSaid(`Showing ${inside.length} designs from ${rupiah(range[0])} to ${rupiah(range[1])}`);
              }}
              className={`h-14 bg-[#14523F] px-6 text-[20px] font-semibold text-white tabular-nums hover:bg-[#10241D] ${FOCUS}`}
            >
              Show {inside.length} {inside.length === 1 ? "design" : "designs"}
            </button>
          ) : (
            <button type="button" onClick={() => update([Math.min(range[0], nearest.price), Math.max(range[1], nearest.price)])} className={`h-14 bg-[#F4A3B5] px-6 text-[20px] font-semibold hover:bg-[#D5E6B8] ${FOCUS}`}>
              Nothing here. Stretch to {rupiah(nearest.price)}
            </button>
          )}
          <p id={`${id}-said`} role="status" className="text-[17px] leading-6">
            {said || (inside.length ? `Half of them cost ${rupiah(inside[Math.floor((inside.length - 1) / 2)].price)} or less` : "")}
          </p>
        </div>
      </div>
    </section>
  );
}
