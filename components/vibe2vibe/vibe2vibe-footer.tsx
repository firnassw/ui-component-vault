// Footer — rebuild bersih (clean room) dari penutup Vibe2Vibe; teks placeholder, tanpa aset asli.

import { useState } from "react";
import { ArrowUpRight, BedDouble, Volleyball, Home, Laptop, Music2, Shirt, Tv } from "lucide-react";

export type Vibe2VibeFooterProps = {
  wordmark?: string;
  tagline?: string;
  rooms?: string[];
  credit?: string;
  year?: number;
};

const FONT = "Inter, Helvetica, Arial, sans-serif";
const PIXEL = "'Silkscreen', 'Courier New', monospace";
const DOCK = [
  { icon: Home, color: "#DFE5EC" }, { icon: Laptop, color: "#2F6FE0" },
  { icon: Volleyball, color: "#FFB040" }, { icon: BedDouble, color: "#FF5F57" },
  { icon: Tv, color: "#FF7EB6" }, { icon: Shirt, color: "#C6F432" },
];

export default function Vibe2VibeFooter({
  wordmark = "Vibe2Vibe",
  tagline = "Chill and play in his room",
  rooms = ["Stanza", "Scrivania", "Canestro", "Muro", "TV", "Armadio"],
  credit = "Crafted w/ love by dverso studio",
  year = 2026,
}: Vibe2VibeFooterProps) {
  const [active, setActive] = useState(0);

  return (
    <footer style={{ fontFamily: FONT }} className="relative overflow-hidden rounded-[22px] border border-white/10 bg-[#121418] text-[#EDF0F2]">
      <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(640px 300px at 18% 0%, rgba(47,111,224,0.22), transparent 62%), radial-gradient(560px 300px at 88% 90%, rgba(198,244,50,0.12), transparent 60%)" }} />
      <div className="relative px-6 pb-8 pt-12 sm:px-10 sm:pt-16">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div className="max-w-[560px]">
            <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#C6F432] text-[#121418]"><Music2 className="h-6 w-6" strokeWidth={2.4} /></span>
            <h3 style={{ fontFamily: PIXEL }} className="mt-5 text-[clamp(40px,9vw,84px)] leading-[0.95] tracking-tight">{wordmark}</h3>
            <p className="mt-4 text-[16px] leading-relaxed text-[#AEB6C2] sm:text-[18px]">{tagline}</p>
            <p className="mt-3 text-[13px] text-[#AEB6C2]">{credit}</p>
          </div>

          <nav aria-label="Rooms" className="min-w-[200px]">
            <p style={{ fontFamily: PIXEL }} className="text-[11px] uppercase tracking-[0.16em] text-[#C6F432]">La stanza</p>
            <ul className="mt-4 space-y-1">
              {rooms.map((room, i) => (
                <li key={room}>
                  <button type="button" onClick={() => setActive(i)} aria-pressed={active === i} className={`group flex w-full items-center justify-between gap-6 rounded-[10px] px-3 py-2 text-left text-[15px] font-semibold transition ${active === i ? "bg-[#1E2125] text-[#C6F432]" : "text-[#EDF0F2] hover:bg-[#1E2125]"}`}>
                    {room}
                    <ArrowUpRight className={`h-4 w-4 transition ${active === i ? "opacity-100" : "opacity-0 group-hover:opacity-70"}`} />
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* dock mini */}
        <div className="mt-12 flex justify-center">
          <div className="flex items-end gap-1.5 rounded-[20px] border border-white/15 bg-white/10 p-2 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md sm:gap-2">
            {DOCK.map(({ icon: Icon, color }, i) => (
              <button key={rooms[i] ?? i} type="button" onClick={() => setActive(i)} aria-label={rooms[i]} title={rooms[i]} className={`flex h-10 w-10 items-center justify-center rounded-[12px] text-[#121418] transition hover:-translate-y-1.5 sm:h-11 sm:w-11 ${active === i ? "-translate-y-1.5 ring-2 ring-white/85" : ""}`} style={{ background: color }}>
                <Icon className="h-5 w-5" strokeWidth={2.2} />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-[12px] text-[#AEB6C2]">
          <p>© {year} {wordmark} — placeholder rebuild, no original assets.</p>
          <p style={{ fontFamily: PIXEL }} className="uppercase tracking-[0.14em]">{rooms[active]}</p>
        </div>
      </div>
    </footer>
  );
}
