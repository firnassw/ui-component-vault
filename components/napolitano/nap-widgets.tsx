import { useState } from "react";
import { CloudSun, Volume2, VolumeX } from "lucide-react";
export interface NapWidgetsProps { city?: string; temp?: string; localLabel?: string; }
export default function NapWidgets({ city = "Naples", temp = "14 °C", localLabel = "Local time" }: NapWidgetsProps) {
  const [muted, setMuted] = useState(false);
  const bars = [3, 6, 9, 5, 8, 4, 7, 10, 6, 3];
  return (
    <section className="w-full bg-[#EEEEEE] px-[16px] py-[48px] text-[#1F1F1F] md:px-[40px]" style={{ fontFamily: "Grotesk, Helvetica, Arial, sans-serif" }}>
      <div className="mx-auto grid max-w-[1440px] gap-[14px] sm:grid-cols-3">
        <div className="rounded-[8px] bg-[#FFFFFF] p-[24px] shadow-sm">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#9F9C9C]" style={{ fontFamily: "'Grotesk Mono', ui-monospace, monospace" }}><span>{city}</span><CloudSun size={18} className="text-[#4F4D4D]" /></div>
          <p className="mt-[26px] text-[56px] font-light leading-none" style={{ fontFamily: "Futurist, Grotesk, Helvetica, Arial, sans-serif" }}>{temp}</p>
          <p className="mt-[10px] text-[13px] text-[#4F4D4D]">Clear over the bay</p>
        </div>
        <div className="rounded-[8px] bg-[#1F1F1F] p-[24px] text-[#EEEEEE] shadow-sm">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#9F9C9C]" style={{ fontFamily: "'Grotesk Mono', ui-monospace, monospace" }}>{localLabel}</p>
          <p className="mt-[26px] text-[56px] font-light leading-none tabular-nums" style={{ fontFamily: "Futurist, Grotesk, Helvetica, Arial, sans-serif" }}>00<span className="text-[#4F4D4D]">:</span>00</p>
          <p className="mt-[10px] text-[13px] text-[#9F9C9C]">Europe / Rome</p>
        </div>
        <div className="rounded-[8px] bg-[#FFFFFF] p-[24px] shadow-sm">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#9F9C9C]" style={{ fontFamily: "'Grotesk Mono', ui-monospace, monospace" }}><span>Sound</span>
            <button type="button" onClick={() => setMuted(!muted)} aria-pressed={muted} aria-label="Toggle sound" className="grid size-[36px] place-items-center rounded-full bg-[#EEEEEE] text-[#1F1F1F] transition hover:bg-[#D2FFCF]">{muted ? <VolumeX size={16} /> : <Volume2 size={16} />}</button>
          </div>
          <div className="mt-[30px] flex h-[56px] items-end gap-[5px]" aria-hidden>
            {bars.map((h, i) => <span key={i} className={"w-[6px] rounded-full transition-all " + (muted ? "bg-[#D9D9D9]" : "bg-[#1F1F1F]")} style={{ height: (muted ? 8 : h * 5) + "px" }} />)}
          </div>
          <p className="mt-[10px] text-[13px] text-[#4F4D4D]">{muted ? "Muted" : "Ambient on"}</p>
        </div>
      </div>
    </section>
  );
}
