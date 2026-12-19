// Hero — rebuild bersih (clean room) dari section Dwell; teks placeholder, tanpa aset asli.
// Foto lanskap diganti ilustrasi SVG buatan sendiri (langit, matahari, bukit, rumah kecil)
// di kartu media tengah; kata serif raksasa biru langit tersebar di frame inset, di layer
// atas kartu supaya ketiganya selalu terbaca utuh.

import { Play } from "lucide-react";

export type DwellHeroProps = { words?: string[]; subtext?: string; storyLabel?: string; ctaLabel?: string; scrollLabel?: string };

const SERIF = "Georgia, 'Times New Roman', serif";

function Landscape() {
  return (
    <svg aria-hidden viewBox="0 0 560 350" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="dwell-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#AAD1EE" />
          <stop offset="55%" stopColor="#D1E5F4" />
          <stop offset="100%" stopColor="#F5F4ED" />
        </linearGradient>
      </defs>
      <rect width="560" height="350" fill="url(#dwell-sky)" />
      <circle cx="438" cy="86" r="34" fill="#F5F4ED" />
      <circle cx="438" cy="86" r="47" fill="none" stroke="#F5F4ED" strokeOpacity="0.55" strokeWidth="1.5" />
      <path d="M0 196 Q140 150 300 182 T560 168 V350 H0 Z" fill="#5D5D49" />
      <path d="M0 248 Q170 204 340 238 T560 228 V350 H0 Z" fill="#373710" />
      <path d="M0 302 Q200 268 400 292 T560 288 V350 H0 Z" fill="#161605" />
      <g stroke="#AAD1EE" strokeOpacity="0.35" strokeWidth="1.5" fill="none">
        <path d="M-10 322 Q200 292 570 312" />
        <path d="M-10 340 Q220 314 570 332" />
      </g>
      <g>
        <rect x="238" y="216" width="84" height="54" fill="#F5F4ED" />
        <path d="M228 218 L280 184 L332 218 Z" fill="#161605" />
        <rect x="270" y="238" width="20" height="32" fill="#161605" />
        <rect x="248" y="230" width="14" height="14" fill="#AAD1EE" />
        <rect x="298" y="230" width="14" height="14" fill="#AAD1EE" />
      </g>
      <path d="M280 270 Q268 306 236 350 L322 350 Q298 308 292 270 Z" fill="#5D5D49" />
    </svg>
  );
}

export default function DwellHero({
  words = ["a new", "way", "home"],
  subtext = "An accessible, debt-free path to having a home and growing your wealth — no deposit, no mortgage.",
  storyLabel = "Our story",
  ctaLabel = "Register",
  scrollLabel = "Scroll for more",
}: DwellHeroProps) {
  return (
    <section className="relative flex overflow-hidden bg-[#373710] text-[#AAD1EE]">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 52% at 12% 0%, #AAD1EE 0%, transparent 58%), linear-gradient(172deg, #5D5D49 0%, #373710 46%, #161605 100%)",
        }}
      />
      <div className="relative m-3 flex flex-1 flex-col rounded-[24px] border border-[#AAD1EE]/60 px-5 pb-8 pt-10 md:m-6 md:px-12 md:pb-10 md:pt-12">
        <h1
          style={{ fontFamily: SERIF, textShadow: "0 2px 24px rgba(22,22,5,0.45)" }}
          className="pointer-events-none relative z-20 font-normal lowercase leading-[0.95] tracking-tight"
        >
          <span className="block pl-[4%] text-[17vw] md:text-[118px]">{words[0]}</span>
          <span className="block pr-[2%] text-right text-[17vw] md:text-[118px]">{words[1]}</span>
          <span className="block pl-[16%] text-[17vw] md:text-[118px]">{words[2]}</span>
        </h1>

        <div className="relative z-10 mx-auto mt-8 w-full max-w-[440px] md:absolute md:left-1/2 md:top-[52%] md:mt-0 md:w-[min(440px,40%)] md:-translate-x-1/2 md:-translate-y-1/2">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] border border-[#F5F4ED]/40 bg-[#161605] shadow-2xl">
            <Landscape />
            <span className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#161605]/85 py-2 pl-4 pr-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5F4ED]">
              {storyLabel}
              <span className="grid h-6 w-6 place-items-center rounded-full bg-[#AAD1EE] text-[#161605]">
                <Play className="h-3 w-3 fill-current" />
              </span>
            </span>
          </div>
        </div>

        <div className="relative z-20 mt-10 flex flex-wrap items-end justify-between gap-6 md:mt-auto md:pt-10">
          <p className="hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D1E5F4] md:flex">
            {scrollLabel}
            <span aria-hidden className="block h-12 w-px bg-gradient-to-b from-[#AAD1EE] to-transparent" />
          </p>
          <a
            href="#"
            className="rounded-full bg-[#F5F4ED] px-9 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#161605] transition hover:bg-[#AAD1EE]"
          >
            {ctaLabel}
          </a>
          <p style={{ fontFamily: SERIF }} className="max-w-[300px] text-[19px] leading-snug text-[#F5F4ED]">
            {subtext}
          </p>
        </div>
      </div>
    </section>
  );
}
