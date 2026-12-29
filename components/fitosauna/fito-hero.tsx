import { useState } from "react";
import { ArrowDown, ArrowRight, Menu, Play } from "lucide-react";

export interface FitoHeroProps {
  headline?: string;
  brand?: string;
  showreelLabel?: string;
}

function BarrelSauna() {
  const staves = ["#B98A63", "#C79A72", "#B98A63", "#D7AF96", "#A87E5A", "#C2956E", "#B98A63", "#D0A582", "#B98A63", "#C79A72", "#A87E5A", "#D7AF96", "#B98A63", "#C2956E"];
  return (
    <svg viewBox="0 0 520 640" className="h-full w-full" role="img" aria-label="Wooden barrel steam sauna">
      <defs>
        <linearGradient id="fito-barrel-shade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#161310" stopOpacity="0.55" />
          <stop offset="0.28" stopColor="#161310" stopOpacity="0.08" />
          <stop offset="0.55" stopColor="#FCF6EC" stopOpacity="0.16" />
          <stop offset="0.82" stopColor="#161310" stopOpacity="0.12" />
          <stop offset="1" stopColor="#161310" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="fito-door-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#736A61" />
          <stop offset="0.55" stopColor="#3A332A" />
          <stop offset="1" stopColor="#161310" />
        </linearGradient>
        <clipPath id="fito-barrel-clip">
          <path d="M70 640 L58 150 Q60 40 160 18 L360 18 Q460 40 462 150 L450 640 Z" />
        </clipPath>
      </defs>
      <ellipse cx="260" cy="628" rx="230" ry="16" fill="#161310" opacity="0.45" />
      <g clipPath="url(#fito-barrel-clip)">
        {staves.map((fill, i) => (
          <rect key={i} x={52 + i * 30} y="0" width="30" height="640" fill={fill} />
        ))}
        {staves.map((_, i) => (
          <line key={`s${i}`} x1={52 + i * 30} y1="0" x2={52 + i * 30} y2="640" stroke="#27221A" strokeOpacity="0.35" strokeWidth="1.5" />
        ))}
        {[86, 150, 470, 560].map((y) => (
          <g key={y}>
            <rect x="40" y={y} width="440" height="14" fill="#27221A" />
            <rect x="40" y={y} width="440" height="3" fill="#736A61" opacity="0.8" />
            {[110, 200, 320, 410].map((x) => (
              <circle key={x} cx={x} cy={y + 7} r="3" fill="#D7AF96" />
            ))}
          </g>
        ))}
        <rect x="40" y="0" width="440" height="640" fill="url(#fito-barrel-shade)" />
        {/* door */}
        <g>
          <rect x="196" y="120" width="128" height="430" rx="64" fill="#8A6A4C" stroke="#27221A" strokeWidth="3" />
          <rect x="210" y="134" width="100" height="402" rx="50" fill="url(#fito-door-glass)" />
          <path d="M228 170 L262 170 L232 500 L214 500 Z" fill="#FCF6EC" opacity="0.14" />
          <rect x="196" y="205" width="20" height="34" fill="#27221A" />
          <rect x="196" y="420" width="20" height="34" fill="#27221A" />
          <circle cx="206" cy="222" r="4" fill="#D7AF96" />
          <circle cx="206" cy="437" r="4" fill="#D7AF96" />
          <rect x="300" y="322" width="10" height="64" rx="5" fill="#27221A" />
          <circle cx="305" cy="322" r="7" fill="#161310" stroke="#D7AF96" strokeWidth="1.5" />
        </g>
        {/* steam wisp */}
        <path d="M392 120 q18 -34 0 -62 q-16 -26 2 -48" fill="none" stroke="#FCF6EC" strokeOpacity="0.5" strokeWidth="5" strokeLinecap="round" />
        <path d="M420 128 q14 -28 0 -52" fill="none" stroke="#FCF6EC" strokeOpacity="0.3" strokeWidth="4" strokeLinecap="round" />
      </g>
      <path d="M70 640 L58 150 Q60 40 160 18 L360 18 Q460 40 462 150 L450 640" fill="none" stroke="#161310" strokeOpacity="0.5" strokeWidth="2" />
    </svg>
  );
}

export default function FitoHero({ headline = "Relieve stress at home", brand = "FITOSAUNA", showreelLabel = "Discover our showreel ’26" }: FitoHeroProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="relative w-full overflow-hidden bg-[#736A61] text-[#FCF6EC]" style={{ fontFamily: "Archivo, Helvetica, Arial, sans-serif" }}>
      {/* shadow-dappled wall */}
      <div aria-hidden className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_18%,#8A8176_0%,#736A61_42%,#4A4238_100%)]" />
        <div className="absolute -left-[120px] top-[40px] h-[420px] w-[560px] rotate-[-18deg] rounded-[100%] bg-[#27221A]/35 blur-[60px]" />
        <div className="absolute right-[8%] top-[-80px] h-[300px] w-[440px] rotate-[24deg] rounded-[100%] bg-[#FCF6EC]/15 blur-[70px]" />
        <div className="absolute bottom-[60px] left-[30%] h-[260px] w-[520px] rotate-[12deg] rounded-[100%] bg-[#161310]/40 blur-[64px]" />
        <div className="absolute left-[6%] top-[34%] h-[120px] w-[300px] rotate-[-28deg] rounded-[100%] bg-[#27221A]/25 blur-[36px]" />
        <div className="absolute right-[26%] top-[52%] h-[90px] w-[260px] rotate-[30deg] rounded-[100%] bg-[#161310]/30 blur-[32px]" />
      </div>

      <div className="relative mx-auto flex min-h-[760px] max-w-[1440px] flex-col px-[20px] md:min-h-[880px] md:px-[40px]">
        <div className="relative flex h-[72px] items-center justify-between border-b border-[#FCF6EC]/25 md:h-[88px]">
          <div className="flex items-center gap-[28px] text-[12px] font-medium tracking-[0.18em]">
            <button type="button" className="flex items-center gap-[10px] transition hover:text-[#D7AF96]"><Menu size={20} strokeWidth={1.5} /> MENU</button>
            <span className="hidden text-[#FCF6EC]/70 sm:inline">EN</span>
          </div>
          <span className="absolute left-1/2 -translate-x-1/2 text-[18px] font-medium tracking-[0.42em] md:text-[24px]" style={{ fontFamily: "'Archivo Narrow', Archivo, Helvetica, Arial, sans-serif" }}>{brand}</span>
          <a href="#" className="hidden rounded-full border border-[#FCF6EC]/60 px-[20px] py-[11px] text-[11px] font-medium uppercase tracking-[0.16em] transition hover:bg-[#FCF6EC] hover:text-[#27221A] md:block">Get a consultation</a>
          <a href="#" className="text-[11px] font-medium uppercase tracking-[0.16em] md:hidden">Consult</a>
        </div>

        {/* barrel, centre-right */}
        <div aria-hidden className="pointer-events-none absolute bottom-[64px] right-[-70px] h-[520px] w-[420px] opacity-95 sm:right-[2%] md:h-[680px] md:w-[550px] lg:right-[9%]">
          <BarrelSauna />
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-center py-[64px]">
          <p className="mb-[24px] text-[11px] uppercase tracking-[0.24em] text-[#D7AF96]" style={{ fontFamily: "'Archivo Narrow', Archivo, Helvetica, Arial, sans-serif" }}>Steam sauna · Handcrafted in Latvia</p>
          <h1 className="max-w-[640px] text-[clamp(44px,7vw,96px)] font-light leading-[0.98] tracking-[-0.02em]">{headline}</h1>
          <div className="mt-[40px] flex items-center gap-[18px]">
            <a href="#" className="rounded-full border border-[#FCF6EC]/70 px-[26px] py-[15px] text-[11px] font-medium uppercase tracking-[0.18em] transition hover:bg-[#FCF6EC] hover:text-[#27221A]">Choose relaxation</a>
            <a href="#" aria-label="Choose relaxation" className="flex h-[50px] w-[50px] items-center justify-center rounded-full border border-[#FCF6EC]/70 transition hover:bg-[#D7AF96] hover:text-[#27221A]">
              <ArrowRight size={19} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className="relative z-10 grid items-end gap-[28px] pb-[36px] md:grid-cols-[360px_1fr_320px]">
          <p className="max-w-[340px] text-[15px] leading-[1.65] text-[#FCF6EC]/85">
            Gentle steam, natural wood and a ritual that fits real life — a compact sauna for deep recovery, better sleep and a calmer mind, without leaving home.
          </p>
          <span className="hidden md:block" />
          <button type="button" onClick={() => setPlaying((v) => !v)} className="group flex items-center gap-[18px] border border-[#FCF6EC]/25 bg-[#27221A]/45 p-[18px] text-left backdrop-blur-[6px] transition hover:border-[#D7AF96]/70">
            <span className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[#FCF6EC] text-[#27221A] transition group-hover:bg-[#D7AF96]">
              <Play size={19} fill="currentColor" strokeWidth={1.5} />
            </span>
            <span>
              <span className="block text-[11px] uppercase tracking-[0.2em] text-[#D7AF96]">{playing ? "Now playing" : "Showreel"}</span>
              <span className="mt-[5px] block text-[15px] font-medium uppercase tracking-[0.08em]">{showreelLabel}</span>
            </span>
          </button>
        </div>

        <div className="relative z-10 flex h-[56px] items-center justify-between border-t border-[#FCF6EC]/25 text-[11px] uppercase tracking-[0.22em] text-[#FCF6EC]/75">
          <span className="flex items-center gap-[10px]">Scroll to explore <ArrowDown size={14} strokeWidth={1.5} className="animate-bounce" /></span>
          <span className="hidden sm:inline">45°C · 99% humidity</span>
          <span>Est. Latvia</span>
        </div>
      </div>
    </section>
  );
}
