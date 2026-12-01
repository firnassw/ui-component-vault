import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Data placeholder — 24 produk body care generik (hanya field filter)  */
/* Semua hitungan di bawah dihitung dari dataset ini, tidak di-hardcode. */
/* ------------------------------------------------------------------ */

type Format = "Cream" | "Balm";
type Scent = "Fragrance-free" | "Citrus";
export type PriceBucketId = "under-20" | "20-30" | "30-40" | "over-40";

export type FilterSelection = {
  formats: Format[];
  scents: Scent[];
  prices: PriceBucketId[];
  inStockOnly: boolean;
  /** Jumlah produk dari dataset yang lolos semua filter aktif. */
  matchCount: number;
  /** Jumlah total produk di dataset. */
  totalCount: number;
};

type FilterProduct = {
  format: Format;
  scent: Scent;
  price: number;
  inStock: boolean;
};

const PRODUCTS: FilterProduct[] = [
  { format: "Cream", scent: "Fragrance-free", price: 28, inStock: true },
  { format: "Cream", scent: "Fragrance-free", price: 34, inStock: true },
  { format: "Balm", scent: "Citrus", price: 22, inStock: true },
  { format: "Cream", scent: "Citrus", price: 32, inStock: true },
  { format: "Balm", scent: "Fragrance-free", price: 26, inStock: false },
  { format: "Cream", scent: "Fragrance-free", price: 30, inStock: true },
  { format: "Balm", scent: "Fragrance-free", price: 24, inStock: true },
  { format: "Cream", scent: "Fragrance-free", price: 36, inStock: false },
  { format: "Cream", scent: "Citrus", price: 24, inStock: true },
  { format: "Balm", scent: "Fragrance-free", price: 18, inStock: true },
  { format: "Balm", scent: "Citrus", price: 20, inStock: true },
  { format: "Balm", scent: "Fragrance-free", price: 27, inStock: true },
  { format: "Cream", scent: "Citrus", price: 29, inStock: true },
  { format: "Cream", scent: "Fragrance-free", price: 31, inStock: false },
  { format: "Cream", scent: "Citrus", price: 28, inStock: true },
  { format: "Balm", scent: "Fragrance-free", price: 33, inStock: true },
  { format: "Cream", scent: "Citrus", price: 26, inStock: true },
  { format: "Balm", scent: "Citrus", price: 38, inStock: true },
  { format: "Cream", scent: "Fragrance-free", price: 35, inStock: true },
  { format: "Cream", scent: "Citrus", price: 19, inStock: true },
  { format: "Balm", scent: "Fragrance-free", price: 42, inStock: true },
  { format: "Balm", scent: "Citrus", price: 21, inStock: false },
  { format: "Cream", scent: "Fragrance-free", price: 32, inStock: true },
  { format: "Cream", scent: "Citrus", price: 30, inStock: true },
];

const PRICE_BUCKETS: { id: PriceBucketId; label: string; test: (p: number) => boolean }[] = [
  { id: "under-20", label: "Under $20", test: (p) => p < 20 },
  { id: "20-30", label: "$20 to $30", test: (p) => p >= 20 && p <= 30 },
  { id: "30-40", label: "$30 to $40", test: (p) => p > 30 && p <= 40 },
  { id: "over-40", label: "Over $40", test: (p) => p > 40 },
];

function bucketOf(price: number): PriceBucketId {
  return PRICE_BUCKETS.find((b) => b.test(price))?.id ?? "under-20";
}

const FORMATS: Format[] = ["Cream", "Balm"];
const SCENTS: Scent[] = ["Fragrance-free", "Citrus"];

function toggleIn<T>(set: Set<T>, value: T): Set<T> {
  const next = new Set(set);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
}

type EcommerceFilterSidebarProps = {
  /** Dipanggil setiap kali pilihan filter berubah. */
  onChange?: (selection: FilterSelection) => void;
};

export default function EcommerceFilterSidebar({ onChange }: EcommerceFilterSidebarProps) {
  const [formats, setFormats] = useState<Set<Format>>(new Set());
  const [scents, setScents] = useState<Set<Scent>>(new Set());
  const [prices, setPrices] = useState<Set<PriceBucketId>>(new Set());
  const [inStockOnly, setInStockOnly] = useState(false);

  const formatCounts = useMemo(() => {
    const counts = new Map<Format, number>();
    for (const p of PRODUCTS) counts.set(p.format, (counts.get(p.format) ?? 0) + 1);
    return counts;
  }, []);
  const scentCounts = useMemo(() => {
    const counts = new Map<Scent, number>();
    for (const p of PRODUCTS) counts.set(p.scent, (counts.get(p.scent) ?? 0) + 1);
    return counts;
  }, []);
  const priceCounts = useMemo(() => {
    const counts = new Map<PriceBucketId, number>();
    for (const p of PRODUCTS) {
      const b = bucketOf(p.price);
      counts.set(b, (counts.get(b) ?? 0) + 1);
    }
    return counts;
  }, []);
  const maxPriceCount = Math.max(
    ...PRICE_BUCKETS.map((b) => priceCounts.get(b.id) ?? 0),
    1,
  );
  const inStockCount = useMemo(() => PRODUCTS.filter((p) => p.inStock).length, []);

  const matchCount = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          (formats.size === 0 || formats.has(p.format)) &&
          (scents.size === 0 || scents.has(p.scent)) &&
          (prices.size === 0 || prices.has(bucketOf(p.price))) &&
          (!inStockOnly || p.inStock),
      ).length,
    [formats, scents, prices, inStockOnly],
  );

  useEffect(() => {
    onChange?.({
      formats: [...formats],
      scents: [...scents],
      prices: [...prices],
      inStockOnly,
      matchCount,
      totalCount: PRODUCTS.length,
    });
  }, [formats, scents, prices, inStockOnly, matchCount, onChange]);

  const activeChips: { key: string; label: string; clear: () => void }[] = [
    ...[...formats].map((f) => ({
      key: `format-${f}`,
      label: f,
      clear: () => setFormats((s) => toggleIn(s, f)),
    })),
    ...[...scents].map((s) => ({
      key: `scent-${s}`,
      label: s,
      clear: () => setScents((prev) => toggleIn(prev, s)),
    })),
    ...[...prices].map((id) => ({
      key: `price-${id}`,
      label: PRICE_BUCKETS.find((b) => b.id === id)?.label ?? id,
      clear: () => setPrices((prev) => toggleIn(prev, id)),
    })),
    ...(inStockOnly
      ? [{ key: "in-stock", label: "In stock", clear: () => setInStockOnly(false) }]
      : []),
  ];

  function clearAll() {
    setFormats(new Set());
    setScents(new Set());
    setPrices(new Set());
    setInStockOnly(false);
  }

  return (
    <aside className="w-full rounded-[24px] bg-white p-5 font-sans text-[#090809] shadow-sm">
      <h2 className="text-base font-semibold">Filters</h2>
      <p className="mt-1 text-xs tabular-nums text-[#8A8780]">
        {matchCount} dari {PRODUCTS.length} produk
      </p>

      {activeChips.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.clear}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#090809] py-1.5 pr-2 pl-3 text-xs font-medium text-white"
            >
              {chip.label}
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ))}
          <button
            type="button"
            onClick={clearAll}
            className="rounded-full px-3 py-1.5 text-xs font-medium text-[#656363] underline underline-offset-2 hover:text-[#090809]"
          >
            Clear all
          </button>
        </div>
      )}

      <div className="mt-5 space-y-7">
        <section>
          <h3 className="text-xs font-semibold tracking-[0.14em] text-[#656363] uppercase">
            Format
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {FORMATS.map((f) => {
              const active = formats.has(f);
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFormats((s) => toggleIn(s, f))}
                  className={`rounded-full border px-3 py-1.5 text-sm font-medium transition ${
                    active
                      ? "border-[#090809] bg-[#090809] text-white"
                      : "border-[#C5C1B7] bg-white text-[#090809] hover:border-[#090809]"
                  }`}
                >
                  {f}{" "}
                  <span className={active ? "text-white/70" : "text-[#8A8780]"}>
                    {formatCounts.get(f) ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section>
          <h3 className="text-xs font-semibold tracking-[0.14em] text-[#656363] uppercase">
            Scent
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {SCENTS.map((s) => {
              const active = scents.has(s);
              return (
                <button
                  key={s}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setScents((prev) => toggleIn(prev, s))}
                  className={`rounded-full border px-3 py-1.5 text-sm font-medium transition ${
                    active
                      ? "border-[#090809] bg-[#090809] text-white"
                      : "border-[#C5C1B7] bg-white text-[#090809] hover:border-[#090809]"
                  }`}
                >
                  {s}{" "}
                  <span className={active ? "text-white/70" : "text-[#8A8780]"}>
                    {scentCounts.get(s) ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section>
          <h3 className="text-xs font-semibold tracking-[0.14em] text-[#656363] uppercase">
            Price
          </h3>
          <ul className="mt-3 space-y-1">
            {PRICE_BUCKETS.map((b) => {
              const count = priceCounts.get(b.id) ?? 0;
              const active = prices.has(b.id);
              return (
                <li key={b.id}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPrices((prev) => toggleIn(prev, b.id))}
                    className={`w-full rounded-xl px-2 py-2 text-left transition ${
                      active ? "bg-[#E6E5E1]" : "hover:bg-[#E6E5E1]/60"
                    }`}
                  >
                    <span className="flex items-baseline justify-between gap-2 text-sm">
                      <span
                        className={`font-medium ${active ? "text-[#090809]" : "text-[#46383D]"}`}
                      >
                        {b.label}
                      </span>
                      <span className="text-xs tabular-nums text-[#8A8780]">{count}</span>
                    </span>
                    <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-[#E6E5E1]">
                      <span
                        className={`block h-full rounded-full ${active ? "bg-[#C84A30]" : "bg-[#46383D]"}`}
                        style={{ width: `${(count / maxPriceCount) * 100}%` }}
                      />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="flex items-center justify-between gap-3 border-t border-[#E6E5E1] pt-5">
          <span className="text-sm font-medium">Availability</span>
          <span className="flex items-center gap-2">
            <span className="text-sm text-[#656363]">
              In stock {inStockCount}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={inStockOnly}
              aria-label="Hanya tampilkan produk yang tersedia"
              onClick={() => setInStockOnly((v) => !v)}
              className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                inStockOnly ? "bg-[#090809]" : "bg-[#C5C1B7]"
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                  inStockOnly ? "left-[22px]" : "left-0.5"
                }`}
              />
            </button>
          </span>
        </section>
      </div>
    </aside>
  );
}
