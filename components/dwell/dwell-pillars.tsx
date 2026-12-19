// Pillars — rebuild bersih (clean room) dari section Dwell; teks placeholder, tanpa aset asli.
// Tiga panel janji bernomor yang bisa dipilih; panel aktif melebar dengan latar olive gelap.

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export type DwellPillarsProps = { pillars?: { title: string; body: string }[]; ctaLabel?: string };

const SERIF = "Georgia, 'Times New Roman', serif";

const DEFAULT_PILLARS = [
  { title: "Build for the future", body: "A new pathway to having a home and building wealth, without a deposit, mortgage or stamp duty." },
  { title: "The freedom to move", body: "Stay for as long as you like, make your home your own, or move as life changes. Your wealth moves with you." },
  { title: "A home made for living", body: "Quality homes designed to be lived in, loved and made your own, with more of the everyday costs taken care of." },
];

export default function DwellPillars({ pillars = DEFAULT_PILLARS, ctaLabel = "How it works" }: DwellPillarsProps) {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-[#F5F4ED] px-5 pb-24 text-[#373710] md:px-12 md:pb-36">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-4 md:grid-cols-3">
          {pillars.map((pillar, i) => {
            const isActive = i === active;
            return (
              <button
                key={pillar.title}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(i)}
                className={`rounded-[24px] p-8 text-left transition-colors duration-300 md:min-h-[420px] ${
                  isActive ? "bg-[#373710] text-[#F5F4ED]" : "bg-[#DAD9D2]/60 text-[#373710] hover:bg-[#D1E5F4]/70"
                }`}
              >
                <span className={`font-mono text-[11px] uppercase tracking-[0.18em] ${isActive ? "text-[#AAD1EE]" : "text-[#5D5D49]"}`}>
                  0{i + 1}
                </span>
                <span style={{ fontFamily: SERIF }} className="mt-16 block text-4xl leading-[1.05] tracking-tight md:mt-24 md:text-[44px]">
                  {pillar.title}
                </span>
                <span className={`mt-5 block max-w-[320px] text-[17px] leading-relaxed ${isActive ? "text-[#DAD9D2]" : "text-[#5D5D49]"}`}>
                  {pillar.body}
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-10 flex justify-center">
          <a
            href="#"
            className="group inline-flex items-center gap-3 rounded-full border border-[#373710] px-8 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] transition hover:bg-[#373710] hover:text-[#F5F4ED]"
          >
            {ctaLabel}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
