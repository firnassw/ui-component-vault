import { useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";

const NAV_ITEMS = ["Shop", "Body Care", "Daily Essentials", "Accessories"];

type EcommerceNavbarProps = {
  /** Jumlah item di tas, tampil di dalam lingkaran hitam tombol Bag. */
  bagCount?: number;
  /** Item nav yang sedang aktif (pill hitam). */
  activeItem?: string;
};

export default function EcommerceNavbar({
  bagCount = 0,
  activeItem = "Body Care",
}: EcommerceNavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-[#E6E5E1] px-4 py-5 font-sans text-[#090809] sm:px-6 lg:px-10">
      <div className="flex items-center justify-between gap-4">
        <a href="#" className="text-2xl font-bold tracking-tight">
          Velora<span className="text-[#C84A30]">.</span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 rounded-full bg-white p-1 shadow-sm md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              href="#"
              aria-current={item === activeItem ? "page" : undefined}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition ${
                item === activeItem
                  ? "bg-[#090809] text-white"
                  : "text-[#46383D] hover:text-[#090809]"
              }`}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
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
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm md:hidden"
            aria-expanded={open}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="mt-3 rounded-[24px] bg-white p-2 shadow-sm md:hidden"
          aria-label="Menu mobile"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              href="#"
              aria-current={item === activeItem ? "page" : undefined}
              className={`block rounded-full px-4 py-2.5 text-sm font-medium ${
                item === activeItem
                  ? "bg-[#090809] text-white"
                  : "text-[#46383D] hover:text-[#090809]"
              }`}
            >
              {item}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
