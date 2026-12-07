import { useEffect, useState } from "react";
import { Menu, Volume2, VolumeX, X } from "lucide-react";

/* ------------------------------------------------------------------ */
/* 6G Studio — Navbar (Paris / Seoul)                                 */
/* Rebuild bersih dari 6g-studio.com (tanpa aset asli). Bar atas       */
/* fixed dengan mix-blend-mode difference: teks putih yang terbaca     */
/* di atas latar apa pun. Kiri: wordmark + jam live Paris dan Seoul.   */
/* Kanan: tautan Works / About / Clients / Contact + toggle suara.    */
/* ------------------------------------------------------------------ */

export type SixGNavLink = {
  label: string;
  href: string;
};

export type SixGStudioNavbarProps = {
  /** Wordmark kiri (default "6G STUDIO"). */
  wordmark?: string;
  /** Tautan navigasi. */
  links?: SixGNavLink[];
  /** Item aktif. */
  activeItem?: string;
  /** Tampilkan jam Paris dan Seoul. */
  showClocks?: boolean;
  /** Status awal toggle suara. */
  soundOn?: boolean;
};

const DEFAULT_LINKS: SixGNavLink[] = [
  { label: "Works", href: "#" },
  { label: "About", href: "#" },
  { label: "Clients", href: "#" },
  { label: "Contact", href: "#" },
];

function useCityTime(timeZone: string) {
  const [now, setNow] = useState("--:--");
  useEffect(() => {
    const tick = () => {
      try {
        setNow(
          new Intl.DateTimeFormat("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone,
          }).format(new Date()),
        );
      } catch {
        setNow("--:--");
      }
    };
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, [timeZone]);
  return now;
}

export default function SixGStudioNavbar({
  wordmark = "6G STUDIO",
  links = DEFAULT_LINKS,
  activeItem = "Works",
  showClocks = true,
  soundOn: initialSound = true,
}: SixGStudioNavbarProps) {
  const [soundOn, setSoundOn] = useState(initialSound);
  const [menuOpen, setMenuOpen] = useState(false);
  const parisTime = useCityTime("Europe/Paris");
  const seoulTime = useCityTime("Asia/Seoul");

  return (
    <header className="sticky top-0 z-30 w-full text-white mix-blend-difference">
      <div className="flex items-center justify-between gap-8 px-6 py-6">
        {/* Kiri: wordmark + jam dua kota */}
        <div className="flex items-center gap-8">
          <a
            href="#"
            onClick={(event) => event.preventDefault()}
            className="font-6g-display text-base leading-none font-bold tracking-[0.08em] whitespace-nowrap uppercase"
          >
            {wordmark}
          </a>
          {showClocks && (
            <div className="hidden items-center gap-6 lg:flex">
              <span className="flex items-center gap-1.5 text-[10px] leading-none tracking-[0.14em] whitespace-nowrap uppercase">
                <span className="text-[#7F7F7F]">Paris (FR)</span>
                <span className="tabular-nums">{parisTime}</span>
              </span>
              <span className="flex items-center gap-1.5 text-[10px] leading-none tracking-[0.14em] whitespace-nowrap uppercase">
                <span className="text-[#7F7F7F]">Seoul (SK)</span>
                <span className="tabular-nums">{seoulTime}</span>
              </span>
            </div>
          )}
        </div>

        {/* Kanan: tautan + suara (desktop) */}
        <div className="flex items-center gap-8 lg:gap-24">
          <nav
            className="hidden items-center gap-8 md:flex lg:gap-24"
            aria-label="Navigasi utama"
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(event) => event.preventDefault()}
                aria-current={link.label === activeItem ? "page" : undefined}
                className={`text-[10px] leading-none tracking-[0.14em] whitespace-nowrap uppercase transition-opacity hover:opacity-60 ${
                  link.label === activeItem ? "font-bold" : "font-normal"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setSoundOn((value) => !value)}
            aria-pressed={soundOn}
            className="hidden items-center gap-2 text-[10px] leading-none tracking-[0.14em] whitespace-nowrap uppercase transition-opacity hover:opacity-60 md:flex"
          >
            {soundOn ? (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {soundOn ? "Sound on" : "Sound off"}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            className="flex h-8 w-8 items-center justify-center md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <nav
          className="border-t border-white/20 bg-[#000000] px-6 py-4 text-white md:hidden"
          aria-label="Menu mobile"
        >
          <ul className="space-y-1">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(event) => {
                    event.preventDefault();
                    setMenuOpen(false);
                  }}
                  className={`block rounded-lg px-3 py-2.5 text-sm ${
                    link.label === activeItem
                      ? "bg-white font-bold text-[#000000]"
                      : "font-medium hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => setSoundOn((value) => !value)}
                aria-pressed={soundOn}
                className="mt-2 flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-white/10"
              >
                {soundOn ? (
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                )}
                {soundOn ? "Sound on" : "Sound off"}
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
