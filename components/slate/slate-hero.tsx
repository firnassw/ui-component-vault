// Hero — rebuild bersih (clean room) dari hero Slate; teks placeholder, tanpa aset asli.
// Mirip aslinya: headline forest besar kiri, tiga kartu vertikal rounded, pill prompt melayang.

import { ArrowRight, Sparkles } from "lucide-react";

export type SlateHeroProps = {
  headline?: string;
  subtext?: string;
  promptLabel?: string;
  chips?: string[];
  ctaLabel?: string;
  demoLabel?: string;
  cardTitle?: string;
};

const FONT = "'Outfit', system-ui, sans-serif";

export default function SlateHero({
  headline = "Create more. Edit less. Stay on brand.",
  subtext = "The all-in-one creation platform for social teams — every post, clip and graphic on brand, in minutes not hours.",
  promptLabel = "Create always on brand",
  chips = ["Define", "Create", "Collaborate"],
  ctaLabel = "Start for free",
  demoLabel = "Request a demo",
  cardTitle = "New in Lifestyle",
}: SlateHeroProps) {
  return (
    <section style={{ fontFamily: FONT }} className="overflow-hidden bg-[#F5F5F4] text-[#0D2E30]">
      <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-12 md:px-8 md:pb-24 md:pt-20">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h1 className="max-w-[760px] text-[44px] font-extrabold leading-[0.98] tracking-tight sm:text-[64px] lg:text-[84px]">
            {headline}
          </h1>
          <div className="max-w-[360px]">
            <p className="text-[17px] leading-relaxed text-[#0D2E30]/70">{subtext}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full bg-[#0D2E30] px-7 py-3.5 font-semibold text-white transition hover:bg-[#00B72B]"
              >
                {ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="rounded-full bg-white px-7 py-3.5 font-semibold ring-1 ring-[#0D2E30]/15 transition hover:ring-[#0D2E30]/40"
              >
                {demoLabel}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {chips.map((chip, i) => (
            <span
              key={chip}
              className="rounded-full px-4 py-1.5 text-[13px] font-semibold"
              style={{
                backgroundColor: ["#E1FF04", "#14C8FF", "#E4C3FF"][i % 3],
                color: "#0D2E30",
              }}
            >
              {chip}
            </span>
          ))}
        </div>

        {/* tiga kartu vertikal; kartu tengah lebih tinggi, pill prompt melayang di atasnya */}
        <div className="relative mt-10 grid grid-cols-3 items-end gap-3 sm:gap-5">
          <div
            className="relative h-[300px] overflow-hidden rounded-[28px] sm:h-[420px] lg:h-[500px]"
            style={{ background: "linear-gradient(165deg,#14454A 0%,#0D2E30 55%,#061A1C 100%)" }}
          >
            <div aria-hidden className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#00B72B]/50 blur-2xl" />
            <div aria-hidden className="absolute bottom-16 left-5 h-24 w-24 rounded-full border-[14px] border-[#E1FF04]/70" />
            <p className="absolute bottom-5 left-5 right-5 text-[15px] font-bold leading-tight text-white sm:text-[20px]">
              Game day,
              <br />
              every day.
            </p>
            <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
              9:16 · Reel
            </span>
          </div>

          <div
            className="relative h-[380px] overflow-hidden rounded-[28px] sm:h-[520px] lg:h-[600px]"
            style={{ background: "linear-gradient(170deg,#5EDBFF 0%,#14C8FF 45%,#0A8FD6 100%)" }}
          >
            <div aria-hidden className="absolute -left-14 top-24 h-52 w-52 rounded-full bg-white/35 blur-2xl" />
            <div aria-hidden className="absolute bottom-28 right-4 h-28 w-28 rotate-12 rounded-[28px] bg-[#FF91FB]/80" />
            <p className="absolute left-5 top-24 max-w-[220px] text-[30px] font-extrabold leading-[0.95] text-[#E1FF04] sm:left-7 sm:top-32 sm:text-[52px]">
              {cardTitle}
            </p>
            <span className="absolute bottom-5 left-5 rounded-full bg-[#0D2E30] px-3.5 py-1.5 text-[11px] font-semibold text-white">
              @yourbrand · 0:24
            </span>
            <span aria-hidden className="absolute bottom-5 right-5 grid h-10 w-10 place-items-center rounded-full bg-white text-[#0D2E30]">
              <Sparkles className="h-4 w-4" />
            </span>
          </div>

          <div
            className="relative h-[300px] overflow-hidden rounded-[28px] sm:h-[420px] lg:h-[500px]"
            style={{ background: "linear-gradient(165deg,#E4C3FF 0%,#FF91FB 70%,#F8ED34 130%)" }}
          >
            <div aria-hidden className="absolute -bottom-12 -right-8 h-48 w-48 rounded-full bg-white/40 blur-2xl" />
            <div aria-hidden className="absolute left-5 top-16 h-20 w-20 rounded-full bg-[#F8ED34]" />
            <p className="absolute bottom-5 left-5 right-5 text-[15px] font-bold leading-tight text-[#0D2E30] sm:text-[20px]">
              Drop day
              <br />
              graphics, done.
            </p>
            <span className="absolute left-5 top-5 rounded-full bg-[#0D2E30] px-3 py-1 text-[11px] font-semibold text-white">
              Template
            </span>
          </div>

          {/* pill prompt melayang di atas kartu tengah */}
          <div className="absolute left-1/2 top-6 z-10 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full bg-white py-2.5 pl-5 pr-2.5 shadow-[0_16px_40px_rgba(13,46,48,0.22)] sm:top-10">
            <Sparkles className="h-4 w-4 shrink-0 text-[#00B72B]" />
            <span className="text-[13px] font-semibold sm:text-[15px]">{promptLabel}</span>
            <span aria-hidden className="h-5 w-5 rounded-md bg-[#14C8FF]" />
            <span aria-hidden className="h-5 w-5 rounded-md bg-[#E1FF04] ring-1 ring-[#0D2E30]/10" />
            <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full bg-[#0D2E30] text-[13px] font-bold text-white">
              Aa
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
