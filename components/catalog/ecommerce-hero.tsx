import { ArrowUpRight, Droplets } from "lucide-react";

type FeaturedProduct = {
  name: string;
  detail: string;
  price: number;
};

type EcommerceHeroProps = {
  /** Judul besar koleksi, mis. "Body Care". */
  title?: string;
  /** Satu-dua kalimat penjelas di bawah judul. */
  subtitle?: string;
  /** Label breadcrumb pertama, mis. "Shop". */
  breadcrumbParent?: string;
  /** Label breadcrumb kedua (halaman aktif), mis. "Body Care". */
  breadcrumbCurrent?: string;
  /** Produk unggulan di kartu mengambang kanan. */
  featured?: FeaturedProduct;
  /** Dipanggil saat tombol panah di kartu unggulan diklik. */
  onFeaturedClick?: () => void;
};

export default function EcommerceHero({
  title = "Body Care",
  subtitle = "Creams and balms for daily use, filtered by format, scent, price and stock.",
  breadcrumbParent = "Shop",
  breadcrumbCurrent = "Body Care",
  featured = { name: "Daily Body Cream", detail: "Cream, 200 ml", price: 28 },
  onFeaturedClick,
}: EcommerceHeroProps) {
  return (
    <section className="bg-[#E6E5E1] px-4 py-8 font-sans text-[#090809] sm:px-6 lg:px-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm text-[#8A8780]">
            {breadcrumbParent} <span className="mx-1 text-[#C5C1B7]">/</span>{" "}
            <span className="font-medium text-[#46383D]">{breadcrumbCurrent}</span>
          </p>
          <h1 className="mt-3 text-5xl leading-none font-bold tracking-tight sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-[#656363]">
            {subtitle}
          </p>
        </div>

        {/* Kartu produk mengambang */}
        <article className="flex w-full max-w-sm items-center gap-4 rounded-[24px] bg-white p-3 shadow-sm">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[18px] bg-[#C5C1B7]">
            <Droplets className="h-7 w-7 text-[#46383D]" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-sm font-semibold">{featured.name}</h2>
            <p className="mt-0.5 text-xs text-[#8A8780]">{featured.detail}</p>
            <p className="mt-1 text-sm font-bold tabular-nums">${featured.price}</p>
          </div>
          <button
            type="button"
            aria-label={`Lihat ${featured.name}`}
            onClick={onFeaturedClick}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#C84A30] text-white transition hover:bg-[#a93e28]"
          >
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </article>
      </div>
    </section>
  );
}
