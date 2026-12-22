// Room — rebuild bersih (clean room) dari kamar 3D Vibe2Vibe; reka ulang CSS, tanpa aset asli.

import { useState } from "react";
import { BedDouble, Volleyball, Home, Laptop, Music2, Shirt, Tv, Volume2 } from "lucide-react";

export type Vibe2VibeRoomProps = {
  title?: string;
  spots?: string[];
  initialSpot?: string;
  graffiti?: string;
};

const FONT = "Inter, Helvetica, Arial, sans-serif";
const PIXEL = "'Silkscreen', 'Courier New', monospace";
const DOCK = [
  { icon: Home, color: "#DFE5EC", label: "Stanza" },
  { icon: Laptop, color: "#2F6FE0", label: "Scrivania" },
  { icon: Volleyball, color: "#FFB040", label: "Canestro" },
  { icon: BedDouble, color: "#FF5F57", label: "Muro" },
  { icon: Tv, color: "#FF7EB6", label: "TV" },
  { icon: Shirt, color: "#C6F432", label: "Armadio" },
];
const POSTERS = [
  "linear-gradient(145deg,#FF5F57,#D7262E)", "linear-gradient(145deg,#2F6FE0,#7EB6FF)",
  "linear-gradient(145deg,#FFB040,#FF7EB6)", "linear-gradient(145deg,#C6F432,#2F6FE0)",
  "linear-gradient(145deg,#DFE5EC,#AEB6C2)", "linear-gradient(145deg,#7C5CFF,#FF7EB6)",
  "linear-gradient(145deg,#FFB040,#D7262E)", "linear-gradient(145deg,#111318,#2F6FE0)",
  "linear-gradient(145deg,#C6F432,#FFB040)", "linear-gradient(145deg,#FF7EB6,#FF5F57)",
  "linear-gradient(145deg,#2F6FE0,#C6F432)", "linear-gradient(145deg,#DFE5EC,#FFB040)",
];

export default function Vibe2VibeRoom({
  title = "Vibe2Vibe",
  spots = ["Scrivania", "Muro", "TV"],
  initialSpot = "Scrivania",
  graffiti = "VIBE",
}: Vibe2VibeRoomProps) {
  const [activeSpot, setActiveSpot] = useState(initialSpot);

  return (
    <section style={{ fontFamily: FONT }} className="overflow-hidden rounded-[22px] border border-white/10 bg-[#121418] text-[#EDF0F2] shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
      {/* title bar jendela OS */}
      <div className="flex items-center justify-between bg-[#DFE5EC] px-4 py-3 text-[#121418] sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#121418] text-[#C6F432]"><Music2 className="h-5 w-5" strokeWidth={2.4} /></span>
          <p style={{ fontFamily: PIXEL }} className="text-[19px] leading-none">{title}</p>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#121418]/8"><Volume2 className="h-4 w-4" /></span>
      </div>

      {/* kamar */}
      <div className="relative min-h-[640px] overflow-hidden" style={{ background: "linear-gradient(180deg,#2A2E35 0%,#1E2125 58%,#3A332A 58.2%,#2B261F 100%)" }}>
        {/* dinding kanan: kolase poster */}
        <div aria-hidden className="absolute right-0 top-0 h-[58%] w-[58%] origin-top-right" style={{ transform: "skewY(-2deg)", background: "#23272E" }}>
          <div className="grid h-full grid-cols-6 gap-1.5 p-3 sm:gap-2 sm:p-4">
            {[...POSTERS, ...POSTERS].map((bg, i) => (
              <div key={i} className="relative overflow-hidden rounded-[3px] border border-white/70 shadow-md" style={{ background: bg, transform: `rotate(${[-4, 3, -2, 5, 2, -5, 4, -3, 3, -4, 2, -2][i % 12]}deg)` }}><span className="absolute left-1 top-1 h-1 w-3/4 rounded bg-white/80" /><span className="absolute bottom-1 left-1 h-1 w-1/2 rounded bg-black/50" /><span className="absolute bottom-3 left-1 h-1 w-2/3 rounded bg-white/60" /></div>
            ))}
          </div>
          <p aria-hidden style={{ fontFamily: PIXEL }} className="absolute bottom-3 right-4 -rotate-6 text-[clamp(44px,8vw,92px)] font-bold leading-none text-[#D7262E] drop-shadow-[3px_3px_0_#111318] sm:right-8">
            {graffiti}
          </p>
        </div>
        {/* dinding kiri polos + jendela cahaya */}
        <div aria-hidden className="absolute left-[4%] top-[7%] h-[34%] w-[26%] rounded-[8px] border-4 border-[#DFE5EC]/80" style={{ background: "linear-gradient(160deg,#BFE0FF,#2F6FE0 70%)" }}>
          <div className="absolute inset-y-0 left-1/2 w-1 bg-[#DFE5EC]/80" />
          <div className="absolute inset-x-0 top-1/2 h-1 bg-[#DFE5EC]/80" />
        </div>

        {/* meja kiri */}
        <div aria-hidden className="absolute bottom-[24%] left-[3%] w-[38%] max-w-[380px]">
          <div className="relative h-[110px] sm:h-[140px]">
            {/* speaker */}
            <div className="absolute bottom-0 left-0 flex h-[92px] w-[62px] flex-col items-center justify-center gap-2 rounded-[8px] bg-[#111318] shadow-xl sm:h-[116px] sm:w-[76px]">
              <span className="h-9 w-9 rounded-full border-4 border-[#3A3F47] bg-[#1E2125] sm:h-11 sm:w-11" />
              <span className="h-4 w-4 rounded-full bg-[#C6F432]" />
            </div>
            {/* laptop */}
            <div className="absolute bottom-0 left-[34%] w-[52%]">
              <div className="flex aspect-[16/10] items-center justify-center rounded-t-[8px] border-[5px] border-[#111318]" style={{ background: "linear-gradient(145deg,#2F6FE0,#7EB6FF)" }}>
                <span style={{ fontFamily: PIXEL }} className="text-[11px] text-white sm:text-[13px]">♪ #001</span>
              </div>
              <div className="h-2.5 rounded-b-[6px] bg-[#AEB6C2]" />
            </div>
            {/* monitor / pad kecil */}
            <div className="absolute bottom-0 right-0 grid grid-cols-2 gap-1 rounded-[6px] bg-[#111318] p-1.5">
              {["#C6F432", "#FF5F57", "#2F6FE0", "#FFB040"].map((c) => <span key={c} className="h-3.5 w-3.5 rounded-[3px] sm:h-4 sm:w-4" style={{ background: c }} />)}
            </div>
          </div>
          <div className="h-3 rounded-[4px] bg-[#DFE5EC] shadow-lg" />
          <div className="mx-3 flex justify-between"><span className="h-16 w-2.5 bg-[#AEB6C2] sm:h-20" /><span className="h-16 w-2.5 bg-[#AEB6C2] sm:h-20" /></div>
        </div>
        {/* kursi biru */}
        <div aria-hidden className="absolute bottom-[13%] left-[17%] w-[13%] max-w-[110px]">
          <div className="h-20 rounded-t-[22px] bg-[#2F6FE0] shadow-xl sm:h-24" />
          <div className="mx-auto h-3 w-[110%] -translate-x-[5%] rounded-full bg-[#2459B8]" />
          <div className="mx-auto h-10 w-2 bg-[#111318]" />
          <div className="mx-auto h-2 w-16 rounded-full bg-[#111318]" />
        </div>

        {/* kasur kanan */}
        <div aria-hidden className="absolute bottom-[16%] right-[3%] w-[42%] max-w-[420px]">
          <div className="ml-auto h-14 w-[16%] rounded-t-[8px] bg-[#5A4632] sm:h-16" />
          <div className="relative h-16 overflow-hidden rounded-[10px] bg-[#DFE5EC] shadow-xl sm:h-20">
            <div className="absolute inset-y-0 right-0 w-[72%]" style={{ background: "linear-gradient(120deg,#FFB040,#FF8A3D)" }} />
            <div className="absolute left-3 top-3 h-8 w-[22%] rounded-[6px] bg-white shadow" />
          </div>
          <div className="mx-3 flex justify-between"><span className="h-8 w-2.5 bg-[#5A4632]" /><span className="h-8 w-2.5 bg-[#5A4632]" /></div>
        </div>
        {/* CRT kanan bawah */}
        <div aria-hidden className="absolute bottom-[6%] right-[6%] w-[19%] max-w-[170px]">
          <div className="rounded-[16px] bg-[#8A919C] p-2.5 shadow-2xl">
            <div className="flex aspect-[4/3] items-center justify-center rounded-[12px]" style={{ background: "repeating-linear-gradient(0deg,#111318 0 3px,#1E2125 3px 6px)" }}>
              <span style={{ fontFamily: PIXEL }} className="text-[12px] text-[#C6F432] sm:text-[15px]">RACE!</span>
            </div>
          </div>
          <div className="mx-auto h-2 w-1/2 bg-[#5A6068]" />
        </div>
        {/* karpet */}
        <div aria-hidden className="absolute bottom-[4%] left-[24%] h-10 w-[38%] rounded-[50%] bg-[#D7262E]/35 blur-[1px]" />

        {/* hotspot */}
        {spots.map((spot, i) => {
          const pos = ["left-[8%] top-[46%]", "right-[16%] top-[12%]", "right-[8%] bottom-[30%]"][i] ?? "left-1/2 top-1/2";
          const isActive = activeSpot === spot;
          return (
            <button key={spot} type="button" onClick={() => setActiveSpot(spot)} aria-pressed={isActive} className={`absolute ${pos} z-10 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] backdrop-blur transition ${isActive ? "border-[#C6F432] bg-[#C6F432] text-[#121418]" : "border-white/30 bg-[#111318]/70 text-[#EDF0F2] hover:border-[#C6F432]"}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-[#121418]" : "bg-[#C6F432]"}`} />
              {spot}
            </button>
          );
        })}

        {/* dock */}
        <nav aria-label="Rooms" className="absolute inset-x-0 bottom-4 z-10 flex justify-center px-3">
          <div className="flex items-end gap-1.5 rounded-[22px] border border-white/20 bg-white/12 p-2 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md sm:gap-2">
            {DOCK.map(({ icon: Icon, color, label }) => (
              <button key={label} type="button" onClick={() => setActiveSpot(label)} aria-label={label} title={label} className={`flex h-11 w-11 items-center justify-center rounded-[13px] text-[#121418] transition hover:-translate-y-1.5 sm:h-12 sm:w-12 ${activeSpot === label ? "-translate-y-1.5 ring-2 ring-white/85" : ""}`} style={{ background: color }}>
                <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.2} />
              </button>
            ))}
          </div>
        </nav>
      </div>
    </section>
  );
}
