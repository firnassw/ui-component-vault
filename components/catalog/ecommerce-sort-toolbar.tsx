import { useState } from "react";
import { ChevronDown } from "lucide-react";

export type SortId = "featured" | "price-asc" | "price-desc" | "name";

const SORT_OPTIONS: { id: SortId; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "name", label: "Name A–Z" },
];

type EcommerceSortToolbarProps = {
  /** Jumlah produk yang tampil, mis. 24. */
  total?: number;
  /** Pilihan sorting awal (default "featured"). */
  defaultSort?: SortId;
  /** Dipanggil setiap kali pilihan sorting berubah. */
  onSortChange?: (sort: SortId) => void;
};

export default function EcommerceSortToolbar({
  total = 24,
  defaultSort = "featured",
  onSortChange,
}: EcommerceSortToolbarProps) {
  const [sort, setSort] = useState<SortId>(defaultSort);

  function handleChange(next: SortId) {
    setSort(next);
    onSortChange?.(next);
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 font-sans text-[#090809]">
      <p className="text-sm font-medium tabular-nums" aria-live="polite">
        {total} product{total === 1 ? "" : "s"}
      </p>
      <label className="relative inline-flex items-center gap-2 rounded-full bg-white py-2 pr-3 pl-4 text-sm shadow-sm">
        <span className="text-[#8A8780]">Sort by</span>
        <select
          value={sort}
          onChange={(e) => handleChange(e.target.value as SortId)}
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
  );
}
