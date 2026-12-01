import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";

export type PortfolioNavItem = {
  label: string;
  href: string;
};

const DEFAULT_ITEMS: PortfolioNavItem[] = [
  { label: "Home", href: "#" },
  { label: "Work", href: "#" },
  { label: "About", href: "#" },
  { label: "Contact", href: "#" },
];

const DISPLAY_FONT = "'Bricolage Grotesque', system-ui, sans-serif";
const MONO_FONT = "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace";

type PortfolioNavbarProps = {
  activeItem?: string;
  items?: PortfolioNavItem[];
  wordmark?: string;
};

export default function PortfolioNavbar({
  activeItem = "Home",
  items = DEFAULT_ITEMS,
  wordmark = "wahid firnas",
}: PortfolioNavbarProps) {
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(18,18,18,0.14)] bg-[rgba(243,240,231,0.84)] backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-[clamp(16px,3vw,40px)]">
        <a
          href="#"
          className="text-lg font-bold lowercase leading-none tracking-tight text-[#121212]"
          style={{ fontFamily: DISPLAY_FONT }}
        >
          {wordmark}
        </a>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Navigasi utama"
        >
          {items.map((item) => {
            const isActive = item.label === activeItem;
            return (
              <a
                key={item.label}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "text-sm font-bold text-[#121212]"
                    : "text-sm font-medium text-[#55524B] transition-colors hover:text-[#121212]"
                }
                style={{ fontFamily: DISPLAY_FONT }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDark((v) => !v)}
            aria-label={dark ? "Beralih ke mode terang" : "Beralih ke mode gelap"}
            aria-pressed={dark}
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(18,18,18,0.14)] bg-transparent px-3 py-1.5 text-[#121212] transition-colors hover:bg-[#E8E3D6]"
          >
            {dark ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
            <span
              className="hidden text-[11px] font-medium uppercase tracking-[0.14em] sm:inline"
              style={{ fontFamily: MONO_FONT }}
            >
              {dark ? "Dark" : "Light"}
            </span>
          </button>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-[rgba(18,18,18,0.14)] p-2 text-[#121212] transition-colors hover:bg-[#E8E3D6] md:hidden"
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
          className="border-t border-[rgba(18,18,18,0.14)] bg-[#F3F0E7] px-[clamp(16px,3vw,40px)] py-3 md:hidden"
          aria-label="Menu mobile"
        >
          <ul className="space-y-1">
            {items.map((item) => {
              const isActive = item.label === activeItem;
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={
                      isActive
                        ? "block rounded-lg bg-[#E8E3D6] px-3 py-2.5 text-sm font-bold text-[#121212]"
                        : "block rounded-lg px-3 py-2.5 text-sm font-medium text-[#55524B] hover:bg-[#E8E3D6] hover:text-[#121212]"
                    }
                    style={{ fontFamily: DISPLAY_FONT }}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
