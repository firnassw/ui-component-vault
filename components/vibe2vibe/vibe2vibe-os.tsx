// OS — rebuild bersih (clean room) dari OS emulation Vibe2Vibe; teks placeholder, tanpa aset asli.

import { useState } from "react";
import { Folder, Gamepad2, Image as ImageIcon, Music2, Wifi } from "lucide-react";

export type Vibe2VibeOsProps = {
  title?: string;
  clock?: string;
  windows?: { id: string; label: string; heading: string; body: string }[];
};

const FONT = "Inter, Helvetica, Arial, sans-serif";
const PIXEL = "'Silkscreen', 'Courier New', monospace";
const ICONS = [Music2, Folder, ImageIcon, Gamepad2];
const ICON_COLORS = ["#C6F432", "#FFB040", "#FF7EB6", "#FF5F57"];

export default function Vibe2VibeOs({
  title = "VibeOS",
  clock = "23:00",
  windows = [
    { id: "music", label: "Musica", heading: "Vibe2Vibe#001", body: "Fuori ora su Spotify. Premi play e resta nella stanza." },
    { id: "files", label: "File", heading: "Demo / Bozze", body: "Cartella placeholder con demo, testi e registrazioni della stanza." },
    { id: "photos", label: "Foto", heading: "Muro", body: "Poster, graffiti e foto della stanza — anteprima placeholder." },
    { id: "games", label: "Giochi", heading: "CRT Race", body: "Minigioco placeholder: gas, freno e classifica sul televisore." },
  ],
}: Vibe2VibeOsProps) {
  const [activeWindow, setActiveWindow] = useState(windows[0]?.id ?? "music");
  const current = windows.find((w) => w.id === activeWindow) ?? windows[0];

  return (
    <section style={{ fontFamily: FONT }} className="relative min-h-[560px] overflow-hidden rounded-[22px] border border-white/10 text-[#EDF0F2] sm:min-h-[620px]" >
      <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(150deg,#2F6FE0 0%,#1D4FA3 45%,#121418 105%)" }} />
      <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#C6F432]/25 blur-3xl" />
      <div aria-hidden className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-[#FF7EB6]/20 blur-3xl" />

      {/* ikon desktop kiri */}
      <div className="absolute left-4 top-5 z-10 flex flex-col gap-4 sm:left-6 sm:top-7">
        {windows.map((w, i) => {
          const Icon = ICONS[i % ICONS.length];
          const isActive = activeWindow === w.id;
          return (
            <button key={w.id} type="button" onClick={() => setActiveWindow(w.id)} aria-pressed={isActive} className="group flex w-[72px] flex-col items-center gap-1.5">
              <span className={`flex h-13 w-13 items-center justify-center rounded-[15px] text-[#121418] shadow-lg transition group-hover:-translate-y-0.5 ${isActive ? "ring-2 ring-white" : ""}`} style={{ background: ICON_COLORS[i % ICON_COLORS.length] }}>
                <Icon className="h-6 w-6" strokeWidth={2.2} />
              </span>
              <span className={`rounded px-1.5 py-0.5 text-[11px] font-semibold ${isActive ? "bg-[#111318]/80" : "bg-[#111318]/45"}`}>{w.label}</span>
            </button>
          );
        })}
      </div>

      {/* jendela terbuka */}
      {current && (
        <div className="absolute left-[104px] right-4 top-16 z-10 overflow-hidden rounded-[16px] border border-white/20 bg-[#1E2125] shadow-[0_30px_70px_rgba(0,0,0,0.55)] sm:left-[180px] sm:right-10 sm:top-20 lg:left-[260px] lg:right-[120px]">
          <div className="flex items-center justify-between bg-[#DFE5EC] px-4 py-2.5 text-[#121418]">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
              <span className="h-3 w-3 rounded-full bg-[#FFB040]" />
              <span className="h-3 w-3 rounded-full bg-[#C6F432]" />
            </div>
            <p style={{ fontFamily: PIXEL }} className="text-[13px]">{current.label} — {title}</p>
            <span className="w-12" aria-hidden />
          </div>
          <div className="p-5 sm:p-7">
            <p style={{ fontFamily: PIXEL }} className="text-[11px] uppercase tracking-[0.16em] text-[#C6F432]">{current.label}</p>
            <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{current.heading}</h3>
            <p className="mt-3 max-w-[46ch] text-[14px] leading-relaxed text-[#AEB6C2] sm:text-[15px]">{current.body}</p>
            <div className="mt-6 grid grid-cols-4 gap-2" aria-hidden>
              {["#C6F432", "#FF5F57", "#2F6FE0", "#FFB040"].map((c, i) => (
                <span key={c} className="h-14 rounded-[10px] sm:h-16" style={{ background: `linear-gradient(145deg, ${c}, #111318)`, opacity: 0.55 + i * 0.13 }} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* taskbar */}
      <div className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-3 rounded-[18px] border border-white/20 bg-[#111318]/80 px-3 py-2.5 shadow-2xl backdrop-blur-md sm:inset-x-5 sm:bottom-4 sm:px-4">
        <div className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#C6F432] text-[#121418]"><Music2 className="h-5 w-5" strokeWidth={2.4} /></span>
          <div className="hidden gap-1.5 sm:flex">
            {windows.map((w, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <button key={w.id} type="button" onClick={() => setActiveWindow(w.id)} aria-label={w.label} title={w.label} className={`flex h-10 w-10 items-center justify-center rounded-[12px] text-[#121418] transition hover:-translate-y-0.5 ${activeWindow === w.id ? "ring-2 ring-white/85" : "opacity-75"}`} style={{ background: ICON_COLORS[i % ICON_COLORS.length] }}>
                  <Icon className="h-5 w-5" strokeWidth={2.2} />
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex items-center gap-3 text-[13px] font-semibold">
          <Wifi className="h-4 w-4 text-[#C6F432]" />
          <span style={{ fontFamily: PIXEL }}>{clock}</span>
        </div>
      </div>
    </section>
  );
}
