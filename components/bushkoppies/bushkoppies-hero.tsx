// Hero — rebuild bersih (clean room) dari hero siaran Bushkoppies; teks placeholder, tanpa aset asli.
// Mirip aslinya: full-bleed seperti live broadcast, headline condensed raksasa cream kanan, NOW SHOWING kiri bawah.

import { useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export type BushkoppiesHeroProps = {
  wordmark?: string;
  links?: string[];
  headlineLines?: string[];
  nowShowingLabel?: string;
  nowShowingTitle?: string;
  progress?: number;
};

const FONT = "'Nudge Wide', Helvetica, Arial, sans-serif";
const DISPLAY = "'Nudge', 'Arial Narrow', Impact, sans-serif";

export default function BushkoppiesHero({
  wordmark = "Bushkoppies",
  links = ["Home", "Work", "Services", "Contact"],
  headlineLines = ["Born &", "Bred"],
  nowShowingLabel = "Now showing",
  nowShowingTitle = "Match-day stories, told loud",
  progress = 62,
}: BushkoppiesHeroProps) {
  const [soundOn, setSoundOn] = useState(false);

  return (
    <section
      style={{ fontFamily: FONT }}
      className="relative flex min-h-[620px] flex-col overflow-hidden bg-[#161615] text-[#FFFEE2] sm:min-h-[720px]"
    >
      {/* latar menyerupai foto siaran: gradasi gelap ke cream + siluet abstrak, tanpa gambar asli */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg,#161615 0%,#23231f 34%,#5c5a44 62%,#c9c39a 84%,#FFFEE2 100%)",
        }}
      />
      <svg
        aria-hidden
        viewBox="0 0 1200 720"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full opacity-70"
      >
        <circle cx="880" cy="300" r="190" fill="#E4B21F" opacity="0.35" />
        <circle cx="880" cy="300" r="120" fill="#F96D3D" opacity="0.3" />
        <path d="M0 720 L0 560 Q300 480 560 540 T1200 520 L1200 720 Z" fill="#161615" opacity="0.55" />
        <path d="M120 720 L300 430 L360 430 L300 720 Z" fill="#161615" opacity="0.7" />
        <path d="M700 720 L840 400 L905 400 L830 720 Z" fill="#161615" opacity="0.75" />
        <circle cx="330" cy="405" r="26" fill="#161615" opacity="0.8" />
        <circle cx="872" cy="372" r="28" fill="#161615" opacity="0.85" />
        <rect x="0" y="690" width="1200" height="4" fill="#FFFEE2" opacity="0.5" />
      </svg>
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg,rgba(22,22,21,0.55) 0%,transparent 45%,rgba(22,22,21,0.35) 100%)",
        }}
      />

      {/* navbar mini */}
      <div className="relative z-10 flex items-center justify-between gap-4 px-[clamp(16px,2.4vw,40px)] pt-[clamp(16px,2.4vw,32px)]">
        <p
          style={{ fontFamily: DISPLAY }}
          className="text-[24px] font-bold uppercase leading-none tracking-[0.02em] sm:text-[32px]"
        >
          {wordmark}
          <span className="text-[#F96D3D]">.</span>
        </p>
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex lg:gap-12">
          {links.map((link) => (
            <a
              key={link}
              href="#"
              className="text-[12px] font-bold uppercase tracking-[0.18em] transition hover:text-[#F96D3D]"
            >
              {link}
            </a>
          ))}
        </nav>
        <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] sm:text-[12px]">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F96D3D] opacity-70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F96D3D]" />
          </span>
          On air
        </span>
      </div>

      {/* headline raksasa kanan */}
      <div className="relative z-10 flex flex-1 items-center justify-end px-[clamp(16px,2.4vw,40px)]">
        <h1
          style={{ fontFamily: DISPLAY }}
          className="text-right text-[clamp(84px,17vw,240px)] font-bold uppercase leading-[0.84] tracking-tight"
        >
          {headlineLines.map((line, i) => (
            <span key={line} className={`block ${i === headlineLines.length - 1 ? "text-[#FFFEE2]" : ""}`}>
              {line}
            </span>
          ))}
        </h1>
      </div>

      {/* bar bawah siaran */}
      <div className="relative z-10 flex flex-wrap items-end justify-between gap-5 px-[clamp(16px,2.4vw,40px)] pb-[clamp(16px,2.4vw,36px)]">
        <div className="min-w-[220px] max-w-[360px] flex-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E4B21F]">
            {nowShowingLabel}
          </p>
          <p
            style={{ fontFamily: DISPLAY }}
            className="mt-1 text-[26px] font-bold uppercase leading-[0.95] sm:text-[34px]"
          >
            {nowShowingTitle}
          </p>
          <div className="mt-3 h-[4px] w-full bg-[#FFFEE2]/30">
            <div className="h-full bg-[#F96D3D]" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSoundOn((s) => !s)}
          aria-pressed={soundOn}
          className="inline-flex items-center gap-2 rounded-full border border-[#FFFEE2]/70 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] backdrop-blur-sm transition hover:border-[#F96D3D] hover:text-[#F96D3D]"
        >
          {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          {soundOn ? "Sound on" : "Sound off"}
        </button>
      </div>
    </section>
  );
}
