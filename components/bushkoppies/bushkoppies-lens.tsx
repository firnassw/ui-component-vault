// Lens — rebuild bersih (clean room) dari section (03) Bushkoppies; data placeholder, tanpa aset asli.
// Mirip aslinya: empat kartu proyek bernomor berbingkai print foto, label disiplin, hover zoom pada visual.

import { ArrowUpRight, Camera } from "lucide-react";

export type BushkoppiesLensCard = {
  label: string;
  title: string;
  client: string;
  gradient: string;
};

export type BushkoppiesLensProps = {
  index?: string;
  sectionLabel?: string;
  title?: string;
  cards?: BushkoppiesLensCard[];
};

const FONT = "'Nudge Wide', Helvetica, Arial, sans-serif";
const DISPLAY = "'Nudge', 'Arial Narrow', Impact, sans-serif";

const DEFAULT_CARDS: BushkoppiesLensCard[] = [
  { label: "Live", title: "Ninety minutes, no script", client: "Club North", gradient: "linear-gradient(160deg,#2E64F8 0%,#161615 90%)" },
  { label: "Campaign", title: "The city wears one colour", client: "United City", gradient: "linear-gradient(160deg,#F96D3D 0%,#E4B21F 110%)" },
  { label: "Design", title: "A crest for the terraces", client: "Home Ground", gradient: "linear-gradient(160deg,#E9E8CF 0%,#8A8A7E 120%)" },
  { label: "Film", title: "Born in the away end", client: "Final Whistle", gradient: "linear-gradient(160deg,#161615 0%,#F96D3D 130%)" },
];

export default function BushkoppiesLens({
  index = "03",
  sectionLabel = "The lens",
  title = "Look closer at the work.",
  cards = DEFAULT_CARDS,
}: BushkoppiesLensProps) {
  return (
    <section
      style={{ fontFamily: FONT }}
      className="overflow-hidden bg-[#161615] px-[clamp(16px,2.4vw,40px)] py-16 text-[#FFFEE2] sm:py-24"
    >
      <div className="flex items-center justify-between border-t-2 border-[#FFFEE2] pt-4">
        <p className="text-[12px] font-bold uppercase tracking-[0.2em]">
          ({index}) <span className="ml-2 text-[#E4B21F]">{sectionLabel}</span>
        </p>
        <Camera className="h-4 w-4 text-[#8A8A7E]" />
      </div>
      <h2
        style={{ fontFamily: DISPLAY }}
        className="mt-6 max-w-[900px] text-[clamp(52px,9vw,124px)] font-bold uppercase leading-[0.87] tracking-tight"
      >
        {title}
      </h2>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card, i) => (
          <a
            key={`${card.label}-${card.title}`}
            href="#"
            className={`group block bg-[#FFFEE2] p-3 pb-4 text-[#161615] shadow-[0_18px_40px_rgba(0,0,0,0.35)] transition duration-300 hover:-translate-y-1.5 ${
              i % 2 === 1 ? "sm:translate-y-8 sm:hover:translate-y-6" : ""
            }`}
          >
            <div className="relative aspect-[4/5] overflow-hidden" style={{ background: card.gradient }}>
              <div
                aria-hidden
                className="absolute inset-0 transition duration-500 group-hover:scale-110"
                style={{
                  background:
                    "radial-gradient(circle at 72% 22%, rgba(255,254,226,0.55) 0%, transparent 42%), linear-gradient(0deg, rgba(22,22,21,0.45), transparent 55%)",
                }}
              />
              <span className="absolute left-3 top-3 bg-[#161615] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#FFFEE2]">
                {card.label}
              </span>
              <span
                style={{ fontFamily: DISPLAY }}
                className="absolute bottom-3 right-3 text-[56px] font-bold leading-none text-[#FFFEE2]/90"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="flex items-start justify-between gap-3 px-1 pt-4">
              <div>
                <p style={{ fontFamily: DISPLAY }} className="text-[26px] font-bold uppercase leading-[0.95]">
                  {card.title}
                </p>
                <p className="mt-1 text-[12px] font-bold uppercase tracking-[0.16em] text-[#8A8A7E]">
                  {card.client}
                </p>
              </div>
              <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#F96D3D] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
