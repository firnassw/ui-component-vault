// Intro — rebuild bersih (clean room) dari section Dwell; teks placeholder, tanpa aset asli.
// Pernyataan serif besar di atas kapur: dua pilihan lama, lalu pertanyaan pembuka jalan ketiga.

import { ArrowRight } from "lucide-react";

export type DwellIntroProps = { lead?: string; choices?: string[]; question?: string; meetLabel?: string; ctaLabel?: string };

const SERIF = "Georgia, 'Times New Roman', serif";

export default function DwellIntro({
  lead = "When it comes to how we live, we've only ever had two choices.",
  choices = ["rent", "buy"],
  question = "What if there was another way?",
  meetLabel = "meet Dwell",
  ctaLabel = "About us",
}: DwellIntroProps) {
  return (
    <section className="bg-[#F5F4ED] px-5 py-24 text-[#373710] md:px-12 md:py-36">
      <div className="mx-auto max-w-[1200px]">
        <p style={{ fontFamily: SERIF }} className="max-w-[820px] text-4xl leading-[1.12] tracking-tight md:text-6xl">
          {lead}
        </p>
        <div className="mt-14 flex flex-wrap items-baseline gap-x-8 gap-y-2">
          {choices.map((choice, i) => (
            <span key={choice} className="flex items-baseline gap-8">
              <span style={{ fontFamily: SERIF }} className="text-6xl lowercase leading-none tracking-tight text-[#5D5D49] line-through decoration-[#AAD1EE] decoration-[3px] md:text-8xl">
                {choice}
              </span>
              {i === 0 && <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5D5D49]">or</span>}
            </span>
          ))}
        </div>
        <div className="mt-20 flex flex-wrap items-end justify-between gap-10 border-t border-[#373710]/15 pt-10">
          <div>
            <p style={{ fontFamily: SERIF }} className="max-w-[640px] text-4xl leading-[1.12] tracking-tight md:text-6xl">
              {question}
            </p>
            <h2 style={{ fontFamily: SERIF }} className="mt-6 text-6xl lowercase leading-none tracking-tight text-[#5D5D49] md:text-8xl">
              {meetLabel}
            </h2>
          </div>
          <a
            href="#"
            className="group inline-flex items-center gap-3 rounded-full bg-[#373710] px-8 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5F4ED] transition hover:bg-[#161605]"
          >
            {ctaLabel}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
