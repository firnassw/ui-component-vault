import { Asterisk, ChevronDown } from "lucide-react";

/* ------------------------------------------------------------------ */
/* 6G Studio — Hero                                                   */
/* Rebuild bersih dari 6g-studio.com (tanpa aset / WebGL asli).        */
/* Hero full-viewport hitam: blok visual placeholder pengganti          */
/* kanvas 3D, headline Eurostile raksasa dengan satu kata aksen        */
/* pink #FF295E, tagline abu-abu, dan bar bawah berisi jam dua kota,   */
/* petunjuk "Scroll to discover", dan tahun.                           */
/* ------------------------------------------------------------------ */

export type SixGStudioHeroProps = {
  /** Headline utama (default "BRANDING & SOCIAL MEDIA DESIGN"). */
  headline?: string;
  /** Kata dalam headline yang diwarnai pink. */
  accentWord?: string;
  /** Tagline di bawah headline. */
  tagline?: string;
  /** Label petunjuk scroll. */
  scrollLabel?: string;
  /** Label lokasi kiri bawah. */
  locationLabel?: string;
  /** Tahun kanan bawah. */
  year?: string;
};

export default function SixGStudioHero({
  headline = "BRANDING & SOCIAL MEDIA DESIGN",
  accentWord = "SOCIAL MEDIA",
  tagline = "6G Studio — branding and social media design between Paris and Seoul.",
  scrollLabel = "Scroll to discover",
  locationLabel = "Paris (FR) — Seoul (SK)",
  year = "2026",
}: SixGStudioHeroProps) {
  const parts = headline.split(accentWord);

  return (
    <section className="relative flex min-h-[600px] w-full flex-col justify-between overflow-hidden bg-[#000000] px-6 py-6 text-white sm:min-h-[100svh]">
      {/* Bar atas */}
      <div className="flex items-start justify-between gap-4">
        <p className="font-6g-display text-sm leading-none font-bold tracking-[0.08em] uppercase">
          6G Studio
        </p>
        <p className="text-[10px] leading-none tracking-[0.14em] text-[#7F7F7F] uppercase">
          Branding &amp; Social Media Design
        </p>
      </div>

      {/* Tengah: visual placeholder + headline */}
      <div className="py-10">
        <div className="mx-auto flex aspect-video w-full max-w-5xl flex-col items-center justify-center gap-4 rounded-[10px] bg-[#1A1A1A]">
          <Asterisk
            className="h-16 w-16 text-[#FF295E]"
            strokeWidth={2.5}
            aria-hidden="true"
          />
          <p className="text-[10px] leading-none tracking-[0.2em] text-[#7F7F7F] uppercase">
            WebGL visual — placeholder
          </p>
        </div>
        <h1 className="font-6g-display mx-auto mt-10 max-w-6xl text-center text-[clamp(40px,7vw,96px)] leading-[0.95] font-bold tracking-tight uppercase">
          {parts[0]}
          <span className="text-[#FF295E]">{accentWord}</span>
          {parts[1] ?? ""}
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-center text-sm leading-relaxed text-[#7F7F7F] sm:text-base">
          {tagline}
        </p>
      </div>

      {/* Bar bawah */}
      <div className="flex items-end justify-between gap-4">
        <p className="hidden text-[10px] leading-none tracking-[0.14em] text-[#7F7F7F] uppercase sm:block">
          {locationLabel}
        </p>
        <p className="flex items-center gap-2 text-[10px] leading-none tracking-[0.14em] uppercase">
          {scrollLabel}
          <ChevronDown
            className="h-3.5 w-3.5 animate-bounce text-[#FF295E]"
            aria-hidden="true"
          />
        </p>
        <p className="text-[10px] leading-none tracking-[0.14em] text-[#7F7F7F] uppercase">
          © {year}
        </p>
      </div>
    </section>
  );
}
