import { useEffect, useRef, useState } from "react";
import { Asterisk, Play, Plus, X } from "lucide-react";

/**
 * Mark spiral kecil — digambar sendiri sebagai path SVG, tanpa aset
 * eksternal. Bukan logo asli situs referensi, hanya motif coil.
 */
function SpiralMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 16 a1.5 1.5 0 0 1 3 0 a3 3 0 0 1 -6 0 a4.5 4.5 0 0 1 9 0 a6 6 0 0 1 -12 0 a7.5 7.5 0 0 1 15 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const MENU_LINKS = ["About", "Work", "Blog", "Contact"];

type AgatsHeroProps = {
  /** Nama brand di navbar, mis. "agats.". */
  brand?: string;
  /** Kata yang berputar di baris tengah headline. */
  words?: string[];
  /** Jeda pergantian kata, dalam milidetik. */
  intervalMs?: number;
};

export default function AgatsHero({
  brand = "agats.",
  words = ["CREATIVE", "BRANDING", "MOTION"],
  intervalMs = 2200,
}: AgatsHeroProps) {
  const [index, setIndex] = useState(0);
  // Kata sebelumnya dipertahankan menumpuk di bawah kata baru selama
  // crossfade, supaya headline tidak pernah kosong sesaat (sebelumnya
  // kata lama di-fade-out dulu, lalu kata baru masuk — ada jeda kosong).
  const [prevWord, setPrevWord] = useState<string | null>(null);
  const [fadeIn, setFadeIn] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const indexRef = useRef(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    if (words.length <= 1) return;
    const timer = window.setInterval(() => {
      const next = (indexRef.current + 1) % words.length;
      setPrevWord(words[indexRef.current]);
      indexRef.current = next;
      setIndex(next);
      setFadeIn(false);
      timers.current.push(
        window.setTimeout(() => setFadeIn(true), 30),
        window.setTimeout(() => setPrevWord(null), 550),
      );
    }, intervalMs);
    return () => {
      window.clearInterval(timer);
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };
  }, [words, intervalMs]);

  return (
    <section className="relative flex min-h-[560px] flex-col overflow-hidden bg-[#0F7A55] px-5 py-6 text-[#F3F0EA] sm:px-8 lg:min-h-[640px] lg:px-12">
      {/* Navbar transparan */}
      <header className="flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-2" aria-label={brand}>
          <SpiralMark className="h-7 w-7 text-[#F3F0EA]" />
          <span className="text-xl font-bold lowercase tracking-tight">
            {brand}
          </span>
        </a>
        <button
          type="button"
          aria-label="Buka menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F3F0EA] text-[#0F7A55] transition hover:scale-105"
        >
          <Plus className="h-5 w-5" aria-hidden="true" />
        </button>
      </header>

      {/* Label + headline */}
      <div className="mt-16 flex-1 sm:mt-20">
        <p className="text-sm leading-snug text-[#F3F0EA]/80 sm:text-base">
          Crafted from Papua,
          <br />
          bold motion DNA
        </p>
        <h1 className="font-agats-display mt-6 text-[clamp(3.5rem,11vw,8rem)] leading-[0.9] tracking-wide uppercase">
          <span className="block">Your</span>
          <span className="relative block">
            {prevWord !== null && (
              <span
                aria-hidden="true"
                className="absolute inset-0 block"
              >
                {prevWord}
              </span>
            )}
            <span
              className="relative block transition-opacity duration-500"
              style={{ opacity: fadeIn ? 1 : 0 }}
            >
              {words[index] ?? ""}
            </span>
          </span>
          <span className="block">
            Agency{" "}
            <Asterisk
              className="inline-block h-[0.72em] w-[0.72em] text-[#FF9EC4]"
              aria-hidden="true"
            />
          </span>
        </h1>
      </div>

      {/* Baris tonton reel */}
      <div className="relative z-10 mt-12 flex items-center gap-3">
        <button
          type="button"
          aria-label="Watch the reel"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F3F0EA]/50 text-[#F3F0EA] transition hover:bg-[#F3F0EA] hover:text-[#0F7A55]"
        >
          <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
        </button>
        <span className="text-[11px] font-semibold tracking-[0.25em] uppercase">
          Watch the reel
        </span>
      </div>

      {/* Blob pink, sebagian terpotong tepi bawah */}
      <div
        className="pointer-events-none absolute right-4 -bottom-12 flex h-36 w-36 items-start justify-center rounded-full bg-[#FF9EC4] pt-9 sm:right-10 sm:-bottom-14 sm:h-44 sm:w-44 sm:pt-11"
        aria-hidden="true"
      >
        <span className="font-agats-display text-lg tracking-wide text-[#1D2B25] uppercase">
          Let&rsquo;s bond
        </span>
      </div>

      {/* Overlay menu sederhana */}
      {menuOpen && (
        <div className="absolute inset-0 z-20 flex flex-col bg-[#0C6244] px-5 py-6 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-2">
              <SpiralMark className="h-7 w-7 text-[#F3F0EA]" />
              <span className="text-xl font-bold lowercase tracking-tight">
                {brand}
              </span>
            </span>
            <button
              type="button"
              aria-label="Tutup menu"
              onClick={() => setMenuOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F3F0EA] text-[#0F7A55] transition hover:scale-105"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <nav
            aria-label="Menu utama"
            className="flex flex-1 flex-col justify-center gap-2"
          >
            {MENU_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                onClick={() => setMenuOpen(false)}
                className="font-agats-display text-5xl tracking-wide text-[#F3F0EA] uppercase transition hover:text-[#FF9EC4] sm:text-6xl"
              >
                {link}
              </a>
            ))}
          </nav>
          <p className="text-sm text-[#F3F0EA]/70">
            {brand} — Creative &amp; Motion Digital Agency
          </p>
        </div>
      )}
    </section>
  );
}
