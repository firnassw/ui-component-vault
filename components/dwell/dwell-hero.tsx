// Hero — rebuild bersih (clean room) dari section Dwell; teks placeholder, tanpa aset asli.
// Komposisi editorial flat: bidang bark polos, serif raksasa dua warna di kiri,
// panel lengkung (arch) langit berisi siluet bukit datar di kanan. Tanpa gradasi
// blur, tanpa ilustrasi kartun — bentuk abstrak yang disengaja.

import { ArrowDown, Play } from "lucide-react";

export type DwellHeroProps = {
  words?: string[];
  kicker?: string;
  subtext?: string;
  storyLabel?: string;
  ctaLabel?: string;
  scrollLabel?: string;
};

const SERIF = "Georgia, 'Times New Roman', serif";

function ArchPanel({ storyLabel }: { storyLabel: string }) {
  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      <div
        aria-hidden
        className="absolute -inset-3 rounded-t-[190px] rounded-b-[28px] border border-[#AAD1EE]/45"
      />
      <div className="relative aspect-[340/520] overflow-hidden rounded-t-[178px] rounded-b-[24px] bg-[#AAD1EE]">
        <svg aria-hidden viewBox="0 0 340 520" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <rect width="340" height="520" fill="#AAD1EE" />
          <path d="M34 520 V196 a136 136 0 0 1 272 0 V520 Z" fill="#D1E5F4" />
          <circle cx="170" cy="196" r="52" fill="#F5F4ED" />
          <circle cx="170" cy="196" r="72" fill="none" stroke="#F5F4ED" strokeOpacity="0.7" strokeWidth="1.5" />
          <path d="M0 392 Q90 336 190 372 T340 356 V520 H0 Z" fill="#5D5D49" />
          <path d="M0 446 Q110 398 220 432 T340 420 V520 H0 Z" fill="#373710" />
          <path d="M0 492 Q130 456 340 478 V520 H0 Z" fill="#161605" />
        </svg>
        <span className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#161605] py-2 pl-4 pr-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5F4ED]">
          {storyLabel}
          <span className="grid h-6 w-6 place-items-center rounded-full bg-[#AAD1EE] text-[#161605]">
            <Play className="h-3 w-3 fill-current" />
          </span>
        </span>
      </div>
      <p className="mt-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#D1E5F4]">
        <span>Melbourne, AU</span>
        <span className="text-[#AAD1EE]">Est. 2026</span>
      </p>
    </div>
  );
}

export default function DwellHero({
  words = ["a new", "way", "home"],
  kicker = "Own without the mortgage",
  subtext = "An accessible, debt-free path to having a home and growing your wealth — no deposit, no mortgage.",
  storyLabel = "Our story",
  ctaLabel = "Register",
  scrollLabel = "Scroll for more",
}: DwellHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#373710] text-[#AAD1EE]">
      <div className="m-3 rounded-[24px] border border-[#AAD1EE]/50 px-6 py-10 md:m-6 md:px-14 md:py-12">
        <div className="grid items-center gap-14 md:grid-cols-[1fr_340px] md:gap-20">
          <div>
            <p className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-[#D1E5F4]">
              <span aria-hidden className="h-px w-10 bg-[#AAD1EE]" />
              {kicker}
            </p>
            <h1
              style={{ fontFamily: SERIF }}
              className="mt-7 font-normal lowercase leading-[0.95] tracking-tight"
            >
              <span className="block text-[19vw] md:text-[138px]">{words[0]}</span>
              <span className="block text-[19vw] italic text-[#F5F4ED] md:text-[138px]">{words[1]}</span>
              <span className="block text-[19vw] md:text-[138px]">
                {words[2]}
                <span className="-ml-[0.06em] text-[#F5F4ED]">.</span>
              </span>
            </h1>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-6">
              <a
                href="#"
                className="rounded-full bg-[#F5F4ED] px-9 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#161605] transition hover:bg-[#AAD1EE]"
              >
                {ctaLabel}
              </a>
              <p style={{ fontFamily: SERIF }} className="max-w-[340px] text-[19px] leading-snug text-[#F5F4ED]">
                {subtext}
              </p>
            </div>
          </div>
          <ArchPanel storyLabel={storyLabel} />
        </div>
        <div className="mt-12 flex items-center justify-between border-t border-[#AAD1EE]/25 pt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D1E5F4]">
          <span className="flex items-center gap-2.5">
            {scrollLabel}
            <ArrowDown className="h-3.5 w-3.5 text-[#AAD1EE]" />
          </span>
          <span className="hidden sm:block">No deposit — no mortgage</span>
          <span className="text-[#AAD1EE]">01 / 03</span>
        </div>
      </div>
    </section>
  );
}
