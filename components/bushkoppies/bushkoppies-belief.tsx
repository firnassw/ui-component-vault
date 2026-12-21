// Belief — rebuild bersih (clean room) dari section (01) Bushkoppies; teks placeholder, tanpa aset asli.
// Mirip aslinya: nomor section kecil, headline condensed raksasa, dua paragraf, aksen flare dan gold.

import { ArrowDown } from "lucide-react";

export type BushkoppiesBeliefProps = {
  index?: string;
  sectionLabel?: string;
  headline?: string;
  paragraphs?: string[];
};

const FONT = "'Nudge Wide', Helvetica, Arial, sans-serif";
const DISPLAY = "'Nudge', 'Arial Narrow', Impact, sans-serif";

export default function BushkoppiesBelief({
  index = "01",
  sectionLabel = "The belief",
  headline = "Sport is a national religion. We tell its gospel.",
  paragraphs = [
    "On match day the whole country speaks one language. We build the stories, films and identities that carry that feeling from the stands to the screen.",
    "No quiet launches, no polite applause. We make work that sounds like a home crowd — loud, loyal and impossible to ignore.",
  ],
}: BushkoppiesBeliefProps) {
  return (
    <section
      style={{ fontFamily: FONT }}
      className="overflow-hidden bg-[#FFFEE2] px-[clamp(16px,2.4vw,40px)] py-16 text-[#161615] sm:py-24"
    >
      <div className="flex items-center justify-between border-t-2 border-[#161615] pt-4">
        <p className="text-[12px] font-bold uppercase tracking-[0.2em]">
          ({index}) <span className="ml-2 text-[#F96D3D]">{sectionLabel}</span>
        </p>
        <ArrowDown className="h-4 w-4 text-[#8A8A7E]" />
      </div>

      <h2
        style={{ fontFamily: DISPLAY }}
        className="mt-10 max-w-[1100px] text-[clamp(52px,9.5vw,132px)] font-bold uppercase leading-[0.88] tracking-tight"
      >
        {headline.split(" ").map((word, i, words) => (
          <span
            key={`${word}-${i}`}
            className={
              i === words.length - 1
                ? "text-[#F96D3D]"
                : word === "national" || word === "religion."
                  ? "text-[#2E64F8]"
                  : undefined
            }
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </h2>

      <div className="mt-12 grid gap-8 sm:mt-16 md:grid-cols-12">
        <div className="hidden md:col-span-4 md:block">
          <span
            aria-hidden
            className="inline-block h-0 w-0 border-y-[10px] border-l-[16px] border-y-transparent border-l-[#E4B21F]"
          />
          <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.2em] text-[#8A8A7E]">
            Est. on the terraces
          </p>
        </div>
        {paragraphs.map((p, i) => (
          <p
            key={i}
            className={`text-[16px] leading-relaxed text-[#161615]/80 sm:text-[18px] md:col-span-4 ${
              i === 0 ? "border-l-4 border-[#F96D3D] pl-5" : ""
            }`}
          >
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}
