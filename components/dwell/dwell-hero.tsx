// Hero — rebuild bersih (clean room) dari section Dwell; teks placeholder, tanpa aset asli.
// Foto lanskap diganti gradasi olive buatan CSS; kata serif raksasa biru langit tersebar di frame inset.

import { Play } from "lucide-react";

export type DwellHeroProps = { words?: string[]; subtext?: string; storyLabel?: string; ctaLabel?: string; scrollLabel?: string };

const SERIF = "Georgia, 'Times New Roman', serif";

export default function DwellHero({
  words = ["a new", "way", "home"],
  subtext = "An accessible, debt-free path to having a home and growing your wealth — no deposit, no mortgage.",
  storyLabel = "Our story",
  ctaLabel = "Register",
  scrollLabel = "Scroll for more",
}: DwellHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#373710] text-[#AAD1EE]">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 55% at 18% 8%, #BADCF7 0%, transparent 55%), radial-gradient(ellipse 70% 60% at 85% 30%, #5D5D49 0%, transparent 60%), linear-gradient(168deg, #DAD9D2 0%, #5D5D49 38%, #373710 68%, #161605 100%)",
        }}
      />
      <div className="relative m-3 rounded-[24px] border border-[#AAD1EE]/70 px-5 pb-10 pt-16 md:m-6 md:px-12 md:pt-20">
        <h1 style={{ fontFamily: SERIF }} className="relative font-normal lowercase leading-[0.92] tracking-tight">
          <span className="block pl-[6%] text-[19vw] md:text-[150px]">{words[0]}</span>
          <span className="block text-right text-[19vw] md:text-[150px]">{words[1]}</span>
          <span className="block pl-[30%] text-[19vw] md:text-[150px]">{words[2]}</span>
        </h1>
        <div className="pointer-events-none absolute left-1/2 top-[34%] hidden w-[min(560px,44%)] -translate-x-1/2 md:block">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-[#161605] shadow-2xl">
            <div
              aria-hidden
              className="absolute inset-0"
              style={{ background: "radial-gradient(circle at 32% 62%, #F5F4ED 0%, #DAD9D2 18%, transparent 42%), linear-gradient(120deg, #30301A, #161605 70%)" }}
            />
            <span className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 border-b border-[#AAD1EE] pb-1 font-mono text-[11px] uppercase tracking-[0.18em]">
              {storyLabel} <Play className="h-3 w-3 fill-current" />
            </span>
          </div>
        </div>
        <div className="relative mt-10 flex flex-wrap items-end justify-between gap-8 md:mt-4">
          <p className="hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] md:flex">
            {scrollLabel}
            <span aria-hidden className="block h-14 w-px bg-gradient-to-b from-[#AAD1EE] to-transparent" />
          </p>
          <a href="#" className="rounded-full bg-[#30301A]/90 px-9 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D1E5F4] transition hover:bg-[#161605]">
            {ctaLabel}
          </a>
          <p style={{ fontFamily: SERIF }} className="max-w-[300px] text-[19px] leading-snug text-[#D1E5F4]">
            {subtext}
          </p>
        </div>
      </div>
    </section>
  );
}
