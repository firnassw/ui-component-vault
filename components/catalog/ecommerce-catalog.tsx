import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Citrus,
  Cloud,
  Droplets,
  Flower2,
  Footprints,
  Hand,
  Leaf,
  Milk,
  Moon,
  PackageSearch,
  Plus,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Sun,
  X,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Data placeholder — 24 produk body care generik (tanpa aset eksternal) */
/* ------------------------------------------------------------------ */

type Format = "Cream" | "Balm";
type Scent = "Fragrance-free" | "Citrus";
type IconKey =
  | "droplets"
  | "leaf"
  | "citrus"
  | "sparkles"
  | "moon"
  | "sun"
  | "cloud"
  | "shield"
  | "hand"
  | "footprints"
  | "flower"
  | "milk";

type Product = {
  id: string;
  name: string;
  format: Format;
  scent: Scent;
  size: string;
  price: number;
  inStock: boolean;
  icon: IconKey;
};

const PRODUCTS: Product[] = [
  { id: "daily-body-cream", name: "Daily Body Cream", format: "Cream", scent: "Fragrance-free", size: "200 ml", price: 28, inStock: true, icon: "droplets" },
  { id: "barrier-repair-cream", name: "Barrier Repair Cream", format: "Cream", scent: "Fragrance-free", size: "150 ml", price: 34, inStock: true, icon: "shield" },
  { id: "citrus-body-balm", name: "Citrus Body Balm", format: "Balm", scent: "Citrus", size: "60 g", price: 22, inStock: true, icon: "citrus" },
  { id: "whipped-shea-cream", name: "Whipped Shea Cream", format: "Cream", scent: "Citrus", size: "200 ml", price: 32, inStock: true, icon: "cloud" },
  { id: "night-recovery-balm", name: "Night Recovery Balm", format: "Balm", scent: "Fragrance-free", size: "60 g", price: 26, inStock: false, icon: "moon" },
  { id: "oat-soothing-cream", name: "Oat Soothing Cream", format: "Cream", scent: "Fragrance-free", size: "250 ml", price: 30, inStock: true, icon: "leaf" },
  { id: "mineral-body-balm", name: "Mineral Body Balm", format: "Balm", scent: "Fragrance-free", size: "90 g", price: 24, inStock: true, icon: "sparkles" },
  { id: "cloud-body-cream", name: "Cloud Body Cream", format: "Cream", scent: "Fragrance-free", size: "200 ml", price: 36, inStock: false, icon: "cloud" },
  { id: "citrus-shower-cream", name: "Citrus Shower Cream", format: "Cream", scent: "Citrus", size: "250 ml", price: 24, inStock: true, icon: "citrus" },
  { id: "fragrance-free-hand-balm", name: "Fragrance-Free Hand Balm", format: "Balm", scent: "Fragrance-free", size: "50 g", price: 18, inStock: true, icon: "hand" },
  { id: "citrus-foot-balm", name: "Citrus Foot Balm", format: "Balm", scent: "Citrus", size: "75 g", price: 20, inStock: true, icon: "footprints" },
  { id: "gentle-oat-balm", name: "Gentle Oat Balm", format: "Balm", scent: "Fragrance-free", size: "60 g", price: 27, inStock: true, icon: "leaf" },
  { id: "citrus-whipped-cream", name: "Citrus Whipped Cream", format: "Cream", scent: "Citrus", size: "150 ml", price: 29, inStock: true, icon: "sparkles" },
  { id: "calming-body-cream", name: "Calming Body Cream", format: "Cream", scent: "Fragrance-free", size: "200 ml", price: 31, inStock: false, icon: "flower" },
  { id: "citrus-body-cream", name: "Citrus Body Cream", format: "Cream", scent: "Citrus", size: "200 ml", price: 28, inStock: true, icon: "sun" },
  { id: "shea-repair-balm", name: "Shea Repair Balm", format: "Balm", scent: "Fragrance-free", size: "90 g", price: 33, inStock: true, icon: "shield" },
  { id: "light-citrus-cream", name: "Light Citrus Cream", format: "Cream", scent: "Citrus", size: "250 ml", price: 26, inStock: true, icon: "droplets" },
  { id: "overnight-citrus-balm", name: "Overnight Citrus Balm", format: "Balm", scent: "Citrus", size: "60 g", price: 38, inStock: true, icon: "moon" },
  { id: "sensitive-skin-cream", name: "Sensitive Skin Cream", format: "Cream", scent: "Fragrance-free", size: "150 ml", price: 35, inStock: true, icon: "milk" },
  { id: "citrus-hand-cream", name: "Citrus Hand Cream", format: "Cream", scent: "Citrus", size: "75 ml", price: 19, inStock: true, icon: "hand" },
  { id: "deep-moisture-balm", name: "Deep Moisture Balm", format: "Balm", scent: "Fragrance-free", size: "120 g", price: 42, inStock: true, icon: "droplets" },
  { id: "morning-citrus-balm", name: "Morning Citrus Balm", format: "Balm", scent: "Citrus", size: "50 g", price: 21, inStock: false, icon: "sun" },
  { id: "everyday-body-cream", name: "Everyday Body Cream", format: "Cream", scent: "Fragrance-free", size: "300 ml", price: 32, inStock: true, icon: "sparkles" },
  { id: "citrus-oat-cream", name: "Citrus Oat Cream", format: "Cream", scent: "Citrus", size: "200 ml", price: 30, inStock: true, icon: "leaf" },
];

const PRODUCT_ICONS: Record<IconKey, typeof Droplets> = {
  droplets: Droplets,
  leaf: Leaf,
  citrus: Citrus,
  sparkles: Sparkles,
  moon: Moon,
  sun: Sun,
  cloud: Cloud,
  shield: ShieldCheck,
  hand: Hand,
  footprints: Footprints,
  flower: Flower2,
  milk: Milk,
};

type PriceBucketId = "under-20" | "20-30" | "30-40" | "over-40";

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

type SortId = "featured" | "price-asc" | "price-desc" | "name";

const SORT_OPTIONS: { id: SortId; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "name", label: "Name A–Z" },
];

function toggleIn<T>(set: Set<T>, value: T): Set<T> {
  const next = new Set(set);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
}

export default function EcommerceCatalog() {
  const [bagCount, setBagCount] = useState(0);
  const [justAdded, setJustAdded] = useState<Set<string>>(new Set());
  const [formats, setFormats] = useState<Set<Format>>(new Set());
  const [scents, setScents] = useState<Set<Scent>>(new Set());
  const [prices, setPrices] = useState<Set<PriceBucketId>>(new Set());
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<SortId>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  /* Semua hitungan dihitung dari dataset penuh — tidak ada yang di-hardcode. */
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
  const maxPriceCount = Math.max(...PRICE_BUCKETS.map((b) => priceCounts.get(b.id) ?? 0), 1);

  const visible = useMemo(() => {
    const list = PRODUCTS.filter(
      (p) =>
        (formats.size === 0 || formats.has(p.format)) &&
        (scents.size === 0 || scents.has(p.scent)) &&
        (prices.size === 0 || prices.has(bucketOf(p.price))) &&
        (!inStockOnly || p.inStock),
    );
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    else sorted.sort((a, b) => Number(b.inStock) - Number(a.inStock)); // Featured: stok tersedia dulu
    return sorted;
  }, [formats, scents, prices, inStockOnly, sort]);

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

  const activeFilterCount = activeChips.length;

  function clearAll() {
    setFormats(new Set());
    setScents(new Set());
    setPrices(new Set());
    setInStockOnly(false);
  }

  function addToBag(id: string) {
    setBagCount((c) => c + 1);
    setJustAdded((prev) => new Set(prev).add(id));
    window.setTimeout(() => {
      setJustAdded((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 1200);
  }

  const filters = (
    <div className="space-y-7">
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
                    <span className={`font-medium ${active ? "text-[#090809]" : "text-[#46383D]"}`}>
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
          <span className="text-sm text-[#656363]">In stock</span>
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
  );

  return (
    <div className="min-h-screen bg-[#E6E5E1] px-4 py-5 font-sans text-[#090809] sm:px-6 lg:px-10 lg:py-8">
      {/* Header */}
      <header className="flex items-center justify-between gap-4">
        <a href="#" className="text-2xl font-bold tracking-tight">
          Velora<span className="text-[#C84A30]">.</span>
        </a>
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 rounded-full bg-white p-1 shadow-sm md:flex"
        >
          {["Shop", "Body Care", "Daily Essentials", "Accessories"].map((item) => (
            <a
              key={item}
              href="#"
              aria-current={item === "Body Care" ? "page" : undefined}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition ${
                item === "Body Care"
                  ? "bg-[#090809] text-white"
                  : "text-[#46383D] hover:text-[#090809]"
              }`}
            >
              {item}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full bg-white py-2 pr-2 pl-4 text-sm font-medium shadow-sm"
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          Bag
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#090809] text-xs font-semibold text-white tabular-nums">
            {bagCount}
          </span>
        </button>
      </header>

      {/* Hero */}
      <section className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm text-[#8A8780]">
            Shop <span className="mx-1 text-[#C5C1B7]">/</span>{" "}
            <span className="font-medium text-[#46383D]">Body Care</span>
          </p>
          <h1 className="mt-3 text-5xl leading-none font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Body Care
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-[#656363]">
            Creams and balms for daily use, filtered by format, scent, price
            and stock.
          </p>
        </div>

        {/* Mini product card */}
        <article className="flex w-full max-w-sm items-center gap-4 rounded-[24px] bg-white p-3 shadow-sm">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[18px] bg-[#C5C1B7]">
            <Droplets className="h-7 w-7 text-[#46383D]" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-sm font-semibold">Daily Body Cream</h2>
            <p className="mt-0.5 text-xs text-[#8A8780]">Cream, 200 ml</p>
            <p className="mt-1 text-sm font-bold">$28</p>
          </div>
          <button
            type="button"
            aria-label="Tambah Daily Body Cream ke tas"
            onClick={() => addToBag("daily-body-cream")}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#C84A30] text-white transition hover:bg-[#a93e28]"
          >
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </article>
      </section>

      {/* Filters toggle (mobile) */}
      <div className="mt-8 lg:hidden">
        <button
          type="button"
          aria-expanded={filtersOpen}
          onClick={() => setFiltersOpen((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-medium shadow-sm"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          Filters
          {activeFilterCount > 0 && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#090809] text-[11px] font-semibold text-white tabular-nums">
              {activeFilterCount}
            </span>
          )}
          <ChevronDown
            className={`h-4 w-4 text-[#8A8780] transition-transform ${filtersOpen ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
        {filtersOpen && (
          <div className="mt-3 rounded-[24px] bg-white p-5 shadow-sm">
            <h2 className="text-base font-semibold">Filters</h2>
            <div className="mt-4">{filters}</div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="mt-6 flex items-start gap-6 lg:mt-8">
        <aside className="sticky top-6 hidden w-60 shrink-0 rounded-[24px] bg-white p-5 shadow-sm lg:block xl:w-64">
          <h2 className="text-base font-semibold">Filters</h2>
          <div className="mt-5">{filters}</div>
        </aside>

        <div className="min-w-0 flex-1">
          {/* Active filters */}
          {activeChips.length > 0 && (
            <div className="mb-4 flex flex-wrap items-center gap-2">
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

          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium tabular-nums" aria-live="polite">
              {visible.length} product{visible.length === 1 ? "" : "s"}
            </p>
            <label className="relative inline-flex items-center gap-2 rounded-full bg-white py-2 pr-3 pl-4 text-sm shadow-sm">
              <span className="text-[#8A8780]">Sort by</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortId)}
                aria-label="Urutkan produk"
                className="cursor-pointer appearance-none bg-transparent pr-5 text-sm font-medium outline-none"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 h-4 w-4 text-[#8A8780]"
                aria-hidden="true"
              />
            </label>
          </div>

          {/* Grid / empty state */}
          {visible.length === 0 ? (
            <div className="mt-6 rounded-[24px] bg-white px-6 py-16 text-center shadow-sm">
              <PackageSearch className="mx-auto h-8 w-8 text-[#C5C1B7]" aria-hidden="true" />
              <h2 className="mt-4 text-lg font-semibold">
                No products match these filters
              </h2>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#656363]">
                Try removing a filter or clearing all filters to see the full
                catalogue again.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-6 rounded-full bg-[#090809] px-5 py-2.5 text-sm font-medium text-white"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <ul className="mt-5 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              {visible.map((p) => {
                const Icon = PRODUCT_ICONS[p.icon];
                const added = justAdded.has(p.id);
                return (
                  <li
                    key={p.id}
                    className="rounded-[24px] bg-white p-3 shadow-sm transition hover:shadow-md"
                  >
                    <div className="flex aspect-[4/3] items-center justify-center rounded-[18px] bg-[#C5C1B7]">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/70 sm:h-16 sm:w-16">
                        <Icon
                          className="h-7 w-7 text-[#46383D]"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                    <h2 className="mt-3 text-[15px] leading-snug font-semibold">
                      {p.name}
                    </h2>
                    <p className="mt-1 text-xs text-[#8A8780]">
                      {p.format}, {p.scent}, {p.size}
                    </p>
                    <div className="mt-3 flex items-end justify-between gap-2">
                      <div>
                        <p className="text-[15px] font-bold tabular-nums">
                          ${p.price}
                        </p>
                        <p
                          className={`mt-0.5 text-xs ${
                            p.inStock ? "text-[#656363]" : "font-medium text-[#C84A30]"
                          }`}
                        >
                          {p.inStock ? "In stock" : "Out of stock"}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={
                          p.inStock
                            ? `Tambah ${p.name} ke tas`
                            : `${p.name} sedang tidak tersedia`
                        }
                        disabled={!p.inStock}
                        onClick={() => addToBag(p.id)}
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                          !p.inStock
                            ? "cursor-not-allowed border border-[#C5C1B7] text-[#8A8780]"
                            : added
                              ? "bg-[#C84A30] text-white"
                              : "bg-[#090809] text-white hover:bg-[#2a2a2a]"
                        }`}
                      >
                        {added ? (
                          <Check className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
