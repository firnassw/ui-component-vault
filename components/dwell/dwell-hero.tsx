// Hero — rebuild bersih (clean room) dari hero Dwell; teks placeholder, tanpa aset asli.
// Mirip aslinya: gradasi langit ke olive gelap, frame inset tipis, kata serif langit
// raksasa tersebar mengelilingi kartu media di tengah, teks pendukung kanan bawah.

import { Play } from "lucide-react";

export type DwellHeroProps = {
  words?: string[];
  subtext?: string;
  storyLabel?: string;
  ctaLabel?: string;
  scrollLabel?: string;
};

const SERIF = "Georgia, 'Times New Roman', serif";

// Kartu media tengah: lanskap senja foto-like dari gradasi + blur lembut,
// siluet paviliun modern rendah dengan jendela hangat, tanpa bentuk kartun.
function MediaCard({ storyLabel }: { storyLabel: string }) {
  return (
    <figure className="absolute left-1/2 top-[46%] z-10 w-[min(78vw,440px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[18px] shadow-[0_32px_80px_rgba(22,22,5,0.55)] ring-1 ring-[#F5F4ED]/25 md:w-[440px]">
      <svg aria-hidden viewBox="0 0 440 300" preserveAspectRatio="xMidYMid slice" className="block aspect-[440/300] w-full">
        <defs>
          <linearGradient id="dwell-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#D1E5F4" />
            <stop offset="0.45" stopColor="#AAD1EE" />
            <stop offset="0.78" stopColor="#E8D9B8" />
            <stop offset="1" stopColor="#C9B083" />
          </linearGradient>
          <radialGradient id="dwell-sun" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#FFF6DE" stopOpacity="0.95" />
            <stop offset="0.35" stopColor="#F5E7C4" stopOpacity="0.55" />
            <stop offset="1" stopColor="#F5E7C4" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="dwell-field" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5D5D49" />
            <stop offset="1" stopColor="#161605" />
          </linearGradient>
          <filter id="dwell-soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <filter id="dwell-softer" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>
        <rect width="440" height="300" fill="url(#dwell-sky)" />
        <circle cx="322" cy="104" r="96" fill="url(#dwell-sun)" />
        <circle cx="322" cy="104" r="17" fill="#FFF8E6" opacity="0.95" filter="url(#dwell-soft)" />
        <g filter="url(#dwell-softer)" opacity="0.65">
          <ellipse cx="88" cy="58" rx="118" ry="15" fill="#F5F4ED" />
          <ellipse cx="318" cy="36" rx="126" ry="12" fill="#F5F4ED" />
          <ellipse cx="210" cy="92" rx="150" ry="13" fill="#F5F4ED" opacity="0.7" />
        </g>
        <path d="M0 188 Q96 150 214 172 T440 158 V300 H0 Z" fill="#7C7C5E" opacity="0.55" filter="url(#dwell-soft)" />
        <path d="M0 214 Q130 184 272 200 T440 192 V300 H0 Z" fill="url(#dwell-field)" />
        <g filter="url(#dwell-softer)" opacity="0.85">
          <ellipse cx="30" cy="200" rx="72" ry="52" fill="#2E2E0E" />
          <ellipse cx="86" cy="216" rx="54" ry="38" fill="#373710" />
          <ellipse cx="414" cy="196" rx="76" ry="56" fill="#2E2E0E" />
          <ellipse cx="360" cy="216" rx="50" ry="36" fill="#373710" />
        </g>
        <ellipse cx="220" cy="240" rx="128" ry="13" fill="#161605" opacity="0.55" filter="url(#dwell-soft)" />
        {/* paviliun modern: atap slab tipis, kaca hangat bermullion, dinding samping */}
        <g>
          <rect x="118" y="172" width="204" height="8" rx="2" fill="#161605" />
          <rect x="132" y="180" width="176" height="52" fill="#1E1E0A" />
          <rect x="140" y="187" width="118" height="38" fill="#F2C979" />
          <rect x="140" y="187" width="118" height="38" fill="#E8B45E" opacity="0.45" />
          <g stroke="#161605" strokeWidth="3">
            <line x1="170" y1="187" x2="170" y2="225" />
            <line x1="200" y1="187" x2="200" y2="225" />
            <line x1="230" y1="187" x2="230" y2="225" />
          </g>
          <rect x="264" y="187" width="36" height="38" fill="#373710" />
          <rect x="126" y="232" width="188" height="5" fill="#161605" opacity="0.8" />
        </g>
        <path d="M188 300 L214 238 L232 238 L246 300 Z" fill="#D1E5F4" opacity="0.16" />
        <rect width="440" height="300" fill="#161605" opacity="0.07" />
      </svg>
      <figcaption className="absolute bottom-3.5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F4ED]">
        {storyLabel}
        <span className="grid h-5 w-5 place-items-center rounded-full bg-[#AAD1EE] text-[#161605]">
          <Play className="h-2.5 w-2.5 fill-current" />
        </span>
      </figcaption>
    </figure>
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
    <section
      className="relative overflow-hidden text-[#AAD1EE]"
      style={{
        background:
          "radial-gradient(ellipse 75% 60% at 16% -6%, rgba(209,229,244,0.95) 0%, rgba(170,209,238,0.55) 38%, rgba(170,209,238,0) 68%), linear-gradient(158deg, #7E9DB4 0%, #4C4C33 34%, #373710 58%, #161605 100%)",
      }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-3 z-30 rounded-[26px] border border-[#D1E5F4]/45 md:inset-5" />
      <div className="relative mx-auto min-h-[620px] max-w-[1440px] md:min-h-[calc(100svh-76px)]">
        <h1 style={{ fontFamily: SERIF }} className="lowercase leading-none tracking-tight">
          <span className="absolute left-[7%] top-[8%] z-20 text-[17vw] md:text-[124px]">{words[0]}</span>
          <span className="absolute right-[6%] top-[36%] z-20 text-[17vw] md:text-[124px]">{words[1]}</span>
          <span className="absolute bottom-[21%] left-[7%] z-20 text-[17vw] md:text-[124px]">{words[2]}</span>
        </h1>

        <MediaCard storyLabel={storyLabel} />

        <p className="absolute bottom-[8%] left-[7%] z-20 border-l border-[#D1E5F4]/50 pl-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#D1E5F4]">
          {scrollLabel}
        </p>

        <a
          href="#"
          className="absolute bottom-[6.5%] left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#161605]/85 px-8 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5F4ED] ring-1 ring-[#F5F4ED]/25 backdrop-blur transition hover:bg-[#AAD1EE] hover:text-[#161605]"
        >
          {ctaLabel}
        </a>

        <p
          style={{ fontFamily: SERIF }}
          className="absolute bottom-[8%] right-[6%] z-20 hidden max-w-[290px] text-[18px] leading-snug text-[#F5F4ED] sm:block"
        >
          {subtext}
        </p>
      </div>
    </section>
  );
}
