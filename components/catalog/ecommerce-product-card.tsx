import { useState } from "react";
import { Check, Citrus, Cloud, Droplets, Plus, ShieldCheck } from "lucide-react";

export type ProductCardIcon = "droplet" | "shield" | "citrus" | "cloud";

const ICONS: Record<ProductCardIcon, typeof Droplets> = {
  droplet: Droplets,
  shield: ShieldCheck,
  citrus: Citrus,
  cloud: Cloud,
};

type EcommerceProductCardProps = {
  /** Nama produk, mis. "Daily Body Cream". */
  name: string;
  /** Format produk, mis. "Cream" atau "Balm". */
  format: string;
  /** Aroma produk, mis. "Fragrance-free" atau "Citrus". */
  scent: string;
  /** Ukuran produk, mis. "200 ml" atau "60 g". */
  size: string;
  /** Harga dalam dolar (ditampilkan sebagai $n). */
  price: number;
  /** false = tombol tambah nonaktif dan status "Out of stock". */
  inStock: boolean;
  /** Ikon di area gambar (default "droplet"). */
  icon?: ProductCardIcon;
  /** Dipanggil saat tombol "+" diklik (hanya saat inStock). */
  onAdd?: () => void;
};

export default function EcommerceProductCard({
  name,
  format,
  scent,
  size,
  price,
  inStock,
  icon = "droplet",
  onAdd,
}: EcommerceProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);
  const Icon = ICONS[icon];

  function handleAdd() {
    if (!inStock) return;
    onAdd?.();
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <article className="rounded-[24px] bg-white p-3 font-sans text-[#090809] shadow-sm transition hover:shadow-md">
      <div className="flex aspect-[4/3] items-center justify-center rounded-[18px] bg-[#C5C1B7]">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/70 sm:h-16 sm:w-16">
          <Icon className="h-7 w-7 text-[#46383D]" aria-hidden="true" />
        </span>
      </div>
      <h2 className="mt-3 text-[15px] leading-snug font-semibold">{name}</h2>
      <p className="mt-1 text-xs text-[#8A8780]">
        {format}, {scent}, {size}
      </p>
      <div className="mt-3 flex items-end justify-between gap-2">
        <div>
          <p className="text-[15px] font-bold tabular-nums">${price}</p>
          <p
            className={`mt-0.5 text-xs ${
              inStock ? "text-[#656363]" : "font-medium text-[#C84A30]"
            }`}
          >
            {inStock ? "In stock" : "Out of stock"}
          </p>
        </div>
        <button
          type="button"
          aria-label={
            inStock ? `Tambah ${name} ke tas` : `${name} sedang tidak tersedia`
          }
          disabled={!inStock}
          onClick={handleAdd}
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
            !inStock
              ? "cursor-not-allowed border border-[#C5C1B7] text-[#8A8780]"
              : justAdded
                ? "bg-[#C84A30] text-white"
                : "bg-[#090809] text-white hover:bg-[#2a2a2a]"
          }`}
        >
          {justAdded ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Plus className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </article>
  );
}
