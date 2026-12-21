// Line-up — rebuild bersih (clean room) dari section (04) Bushkoppies; teks placeholder, tanpa aset asli.
// Mirip aslinya: enam posisi sepak bola dipetakan ke layanan, baris aktif terbuka dengan deskripsi.

import { useState } from "react";
import { Plus } from "lucide-react";

export type BushkoppiesPosition = {
  position: string;
  service: string;
  description: string;
};

export type BushkoppiesLineupProps = {
  index?: string;
  sectionLabel?: string;
  title?: string;
  positions?: BushkoppiesPosition[];
};

const FONT = "'Nudge Wide', Helvetica, Arial, sans-serif";
const DISPLAY = "'Nudge', 'Arial Narrow', Impact, sans-serif";

const DEFAULT_POSITIONS: BushkoppiesPosition[] = [
  { position: "Captain", service: "Strategy", description: "The game plan before kick-off: positioning, audiences and the one idea every channel plays to." },
  { position: "Playmaker", service: "Creative development", description: "Concepts that set the tempo — campaigns built to travel from stadium screens to group chats." },
  { position: "Winger", service: "Animation", description: "Fast, wide and built for the feed: motion systems, loops and match-day graphics at pace." },
  { position: "Number 10", service: "Design", description: "The magic touch: identities, kits, posters and visual worlds fans want to wear." },
  { position: "Striker", service: "Videography", description: "Finishing in front of goal: launch films, documentaries and content that converts." },
  { position: "Box-to-box", service: "Digital & social", description: "Everywhere, all match: always-on social, community and live coverage from whistle to whistle." },
];

export default function BushkoppiesLineup({
  index = "04",
  sectionLabel = "Services",
  title = "The line-up",
  positions = DEFAULT_POSITIONS,
}: BushkoppiesLineupProps) {
  const [active, setActive] = useState(0);

  return (
    <section
      style={{ fontFamily: FONT }}
      className="overflow-hidden bg-[#FFFEE2] px-[clamp(16px,2.4vw,40px)] py-16 text-[#161615] sm:py-24"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-t-2 border-[#161615] pt-4">
        <p className="text-[12px] font-bold uppercase tracking-[0.2em]">
          ({index}) <span className="ml-2 text-[#F96D3D]">{sectionLabel}</span>
        </p>
        <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#8A8A7E]">
          Formation 4—4—2, always attacking
        </p>
      </div>
      <h2
        style={{ fontFamily: DISPLAY }}
        className="mt-6 text-[clamp(56px,10vw,140px)] font-bold uppercase leading-[0.85] tracking-tight"
      >
        {title}
      </h2>

      <div className="mt-10 border-t border-[#161615]/25">
        {positions.map((p, i) => {
          const isActive = active === i;
          return (
            <div key={p.position} className={`border-b border-[#161615]/25 transition ${isActive ? "bg-[#161615] text-[#FFFEE2]" : ""}`}>
              <button
                type="button"
                aria-expanded={isActive}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className="grid w-full grid-cols-12 items-center gap-3 px-3 py-4 text-left sm:px-4 sm:py-5"
              >
                <span className={`col-span-2 text-[12px] font-bold tabular-nums sm:col-span-1 ${isActive ? "text-[#E4B21F]" : "text-[#8A8A7E]"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  style={{ fontFamily: DISPLAY }}
                  className="col-span-10 text-[34px] font-bold uppercase leading-none sm:col-span-5 sm:text-[52px]"
                >
                  {p.position}
                </span>
                <span
                  className={`col-span-9 pl-[16.6%] text-[12px] font-bold uppercase tracking-[0.16em] sm:col-span-5 sm:pl-0 sm:text-[13px] ${
                    isActive ? "text-[#F96D3D]" : "text-[#2E64F8]"
                  }`}
                >
                  {p.service}
                </span>
                <span className="col-span-1 justify-self-end">
                  <Plus className={`h-5 w-5 transition duration-300 ${isActive ? "rotate-45 text-[#F96D3D]" : "text-[#8A8A7E]"}`} />
                </span>
              </button>
              {isActive && (
                <p className="max-w-[640px] px-3 pb-6 pl-[19%] text-[15px] leading-relaxed text-[#FFFEE2]/80 sm:px-4 sm:pl-[12.5%] sm:text-[16px]">
                  {p.description}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
