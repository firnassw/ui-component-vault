// Graffiti — rebuild bersih (clean room) dari dinding "Muro" Vibe2Vibe; teks placeholder, tanpa aset asli.

import { useState } from "react";
import { SprayCan, Trash2 } from "lucide-react";

export type Vibe2VibeGraffitiProps = {
  roomLabel?: string;
  title?: string;
  bigTag?: string;
  tagWords?: string[];
};

const FONT = "Inter, Helvetica, Arial, sans-serif";
const PIXEL = "'Silkscreen', 'Courier New', monospace";
const SPRAY_COLORS = ["#C6F432", "#D7262E", "#2F6FE0", "#FFB040"];
const POSTERS = [
  "linear-gradient(145deg,#FF5F57,#D7262E)", "linear-gradient(145deg,#2F6FE0,#7EB6FF)",
  "linear-gradient(145deg,#FFB040,#FF7EB6)", "linear-gradient(145deg,#DFE5EC,#AEB6C2)",
  "linear-gradient(145deg,#7C5CFF,#FF7EB6)", "linear-gradient(145deg,#C6F432,#2F6FE0)",
  "linear-gradient(145deg,#111318,#2F6FE0)", "linear-gradient(145deg,#FFB040,#D7262E)",
  "linear-gradient(145deg,#FF7EB6,#FF5F57)", "linear-gradient(145deg,#2F6FE0,#C6F432)",
];
// posisi deterministik untuk tag baru (persen left/top + rotasi)
const SPOTS = [
  { left: "8%", top: "14%", rotate: -7 }, { left: "58%", top: "10%", rotate: 5 },
  { left: "30%", top: "52%", rotate: -4 }, { left: "72%", top: "48%", rotate: 8 },
  { left: "14%", top: "70%", rotate: 6 }, { left: "48%", top: "76%", rotate: -8 },
  { left: "80%", top: "72%", rotate: -5 }, { left: "38%", top: "28%", rotate: 4 },
];

type Tag = { word: string; color: string; spot: number };

export default function Vibe2VibeGraffiti({
  roomLabel = "Muro",
  title = "Lascia il tuo tag",
  bigTag = "VIBE!",
  tagWords = ["VIBE", "STANZA", "23:00", "DVR", "CHILL", "PLAY", "ROOM", "001"],
}: Vibe2VibeGraffitiProps) {
  const [color, setColor] = useState(SPRAY_COLORS[1]);
  const [tags, setTags] = useState<Tag[]>([{ word: tagWords[0] ?? "VIBE", color: SPRAY_COLORS[0], spot: 2 }]);

  const addTag = () => {
    setTags((prev) => {
      const next = prev.length;
      return [...prev, { word: tagWords[next % tagWords.length], color, spot: next % SPOTS.length }];
    });
  };

  return (
    <section style={{ fontFamily: FONT }} className="overflow-hidden rounded-[22px] border border-white/10 bg-[#121418] text-[#EDF0F2]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#1E2125] px-5 py-4 sm:px-7">
        <div>
          <p style={{ fontFamily: PIXEL }} className="text-[11px] uppercase tracking-[0.16em] text-[#FF5F57]">{roomLabel} · Graffiti wall</p>
          <h3 className="mt-1 text-xl font-bold sm:text-2xl">{title}</h3>
        </div>
        <div className="flex items-center gap-2" role="group" aria-label="Spray colour">
          {SPRAY_COLORS.map((c) => (
            <button key={c} type="button" onClick={() => setColor(c)} aria-pressed={color === c} aria-label={`Spray ${c}`} className={`h-9 w-9 rounded-full border-2 transition hover:scale-110 ${color === c ? "border-white scale-110" : "border-white/20"}`} style={{ background: c }} />
          ))}
          <button type="button" onClick={() => setTags([])} aria-label="Clear tags" className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#111318] transition hover:border-[#FF5F57] hover:text-[#FF5F57]">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <button type="button" onClick={addTag} aria-label="Tap the wall to add a graffiti tag" className="relative block min-h-[460px] w-full cursor-crosshair overflow-hidden text-left sm:min-h-[520px]" style={{ background: "#23272E" }}>
        <span aria-hidden className="absolute inset-0 grid grid-cols-3 gap-2.5 p-4 sm:grid-cols-5 sm:gap-3 sm:p-6">
          {POSTERS.map((bg, i) => (
            <span key={i} className="rounded-[4px] border-2 border-white/70 shadow-md" style={{ background: bg, transform: `rotate(${[-4, 3, -2, 5, 2, -5, 4, -3, 3, -4][i]}deg)` }} />
          ))}
        </span>
        <span aria-hidden style={{ fontFamily: PIXEL }} className="absolute left-1/2 top-[38%] -translate-x-1/2 -rotate-6 whitespace-nowrap text-[clamp(64px,14vw,150px)] font-bold leading-none text-[#D7262E] drop-shadow-[5px_5px_0_#111318]">
          {bigTag}
        </span>
        {tags.map((tag, i) => {
          const spot = SPOTS[tag.spot];
          return (
            <span key={`${tag.word}-${i}`} style={{ fontFamily: PIXEL, left: spot.left, top: spot.top, color: tag.color, transform: `rotate(${spot.rotate}deg)`, textShadow: "3px 3px 0 #111318" }} className="absolute text-[clamp(22px,4.5vw,42px)] font-bold leading-none">
              {tag.word}
            </span>
          );
        })}
        <span className="absolute bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/25 bg-[#111318]/80 px-4 py-2 text-[12px] font-bold uppercase tracking-[0.12em] backdrop-blur">
          <SprayCan className="h-4 w-4" style={{ color }} /> Tap wall to spray · {tags.length} tag{tags.length === 1 ? "" : "s"}
        </span>
      </button>
    </section>
  );
}
