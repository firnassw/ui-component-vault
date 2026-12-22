// Navbar — rebuild bersih (clean room) dari title bar + dock Vibe2Vibe; teks placeholder, tanpa aset asli.

import { useState } from "react";
import { BedDouble, Volleyball, Home, Laptop, Music2, Shirt, Tv, Volume2, VolumeX } from "lucide-react";

export type Vibe2VibeNavbarProps = {
  title?: string;
  rooms?: string[];
  initialActive?: number;
};

const FONT = "Inter, Helvetica, Arial, sans-serif";
const PIXEL = "'Silkscreen', 'Courier New', monospace";

const ICONS = [Home, Laptop, Volleyball, BedDouble, Tv, Shirt];
const COLORS = ["#DFE5EC", "#2F6FE0", "#FFB040", "#FF5F57", "#FF7EB6", "#C6F432"];

export default function Vibe2VibeNavbar({
  title = "Vibe2Vibe",
  rooms = ["Stanza", "Scrivania", "Canestro", "Muro", "TV", "Armadio"],
  initialActive = 0,
}: Vibe2VibeNavbarProps) {
  const [active, setActive] = useState(initialActive);
  const [soundOn, setSoundOn] = useState(true);

  return (
    <header style={{ fontFamily: FONT }} className="relative overflow-hidden rounded-[20px] border border-white/10 bg-[#121418] text-[#EDF0F2]">
      <div className="flex items-center justify-between gap-4 bg-[#DFE5EC] px-4 py-3 text-[#121418] sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#121418] text-[#C6F432]">
            <Music2 className="h-5 w-5" strokeWidth={2.4} />
          </span>
          <p style={{ fontFamily: PIXEL }} className="text-[18px] leading-none sm:text-[20px]">{title}</p>
          <span className="hidden rounded-full bg-[#121418]/8 px-2.5 py-1 text-[11px] font-semibold text-[#121418]/70 sm:inline">vibe2vibe.it</span>
        </div>
        <button type="button" onClick={() => setSoundOn((s) => !s)} aria-pressed={soundOn} aria-label="Toggle sound" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#121418]/8 transition hover:bg-[#121418] hover:text-[#C6F432]">
          {soundOn ? <Volume2 className="h-4.5 w-4.5" /> : <VolumeX className="h-4.5 w-4.5" />}
        </button>
      </div>

      <div aria-hidden className="h-28 sm:h-32" style={{ background: "linear-gradient(135deg,#1E2125 0%,#121418 55%,#111318 100%)" }} />

      <nav aria-label="Rooms" className="absolute inset-x-0 bottom-4 flex justify-center px-3">
        <div className="flex items-end gap-1.5 rounded-[22px] border border-white/15 bg-white/10 p-2 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md sm:gap-2 sm:p-2.5">
          {rooms.map((room, i) => {
            const Icon = ICONS[i % ICONS.length];
            const isActive = active === i;
            return (
              <button key={room} type="button" onClick={() => setActive(i)} aria-pressed={isActive} className="group relative flex flex-col items-center">
                <span className={`pointer-events-none absolute -top-9 whitespace-nowrap rounded-md bg-[#111318] px-2 py-1 text-[11px] font-semibold text-[#EDF0F2] transition ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
                  {room}
                </span>
                <span className={`flex h-11 w-11 items-center justify-center rounded-[13px] text-[#121418] transition-all duration-200 group-hover:-translate-y-1.5 sm:h-13 sm:w-13 ${isActive ? "-translate-y-1.5 ring-2 ring-white/80" : ""}`} style={{ background: COLORS[i % COLORS.length] }}>
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.2} />
                </span>
                <span className={`mt-1.5 h-1 w-1 rounded-full ${isActive ? "bg-[#C6F432]" : "bg-transparent"}`} />
              </button>
            );
          })}
        </div>
      </nav>
      <p style={{ fontFamily: PIXEL }} className="absolute left-4 top-[68px] text-[11px] uppercase tracking-[0.14em] text-[#AEB6C2] sm:left-6">
        {rooms[active]}
      </p>
    </header>
  );
}
