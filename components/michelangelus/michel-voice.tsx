import { useState } from "react";
import { Feather } from "lucide-react";

export interface MichelVoiceProps { headline?: string; body?: string; manuscripts?: string; }

export default function MichelVoice({ headline = "From the personal voice to monumental presence", body = "Over 300 manuscripts studied by hand: lowercase letters from private handwriting and signature curves, uppercase traced from the autograph on the Pietà and the inscription on St. Peter's dome.", manuscripts = "300+" }: MichelVoiceProps) {
  const [mode, setMode] = useState<"voice" | "monument">("voice");
  return (
    <section className="w-full bg-[#171717] text-[#EDEDE9]" style={{ fontFamily: "Michelangelus, Georgia, 'Times New Roman', serif" }}>
      <div className="mx-auto max-w-[1440px] px-[16px] py-[80px] md:px-[40px] md:py-[120px]">
        <p className="mb-[18px] flex items-center gap-[8px] text-[13px] uppercase tracking-[0.22em] text-[#FF9CEF]"><Feather size={15} /> Research · {manuscripts} manuscripts</p>
        <h2 className="max-w-[900px] text-[clamp(36px,4.6vw,66px)] leading-[1.05]">{headline}</h2>
        <div className="mt-[44px] flex gap-[8px]" role="group" aria-label="Voice or monument">
          {(["voice", "monument"] as const).map((m) => (
            <button key={m} type="button" onClick={() => setMode(m)} aria-pressed={mode === m}
              className={"rounded-full border px-[20px] py-[10px] text-[15px] capitalize italic transition " + (mode === m ? "border-[#FF9CEF] bg-[#FF9CEF] text-[#171717]" : "border-white/30 text-white/80 hover:border-[#FF9CEF]")}>{m}</button>
          ))}
        </div>
        <div className="mt-[36px] grid gap-[24px] md:grid-cols-[1.2fr_1fr]">
          <div className="flex min-h-[340px] flex-col justify-center overflow-hidden rounded-[8px] bg-[#F5F5F5] px-[32px] py-[40px] text-[#171717]">
            {mode === "voice" ? (
              <p className="text-[clamp(26px,3.4vw,44px)] italic leading-[1.35]">the quick hand writes,<br />the curve remembers —<br /><span className="text-[#5B74EB]">a signature becomes a letter.</span></p>
            ) : (
              <p className="text-[clamp(34px,5vw,72px)] font-bold uppercase leading-[1.02] tracking-[0.04em]">San Pietro<br /><span className="text-[#5B74EB]">In Vaticano</span></p>
            )}
          </div>
          <div className="flex flex-col justify-between gap-[24px]">
            <p className="text-[18px] leading-[1.65] text-white/75">{body}</p>
            <div className="grid grid-cols-3 gap-[12px] text-center">
              {[["a", "lowercase"], ["A", "uppercase"], ["&", "ligature"]].map(([g, label]) => (
                <div key={label} className="rounded-[8px] border border-white/15 py-[20px]">
                  <p className="text-[44px] leading-none text-[#FDD9FF]">{g}</p>
                  <p className="mt-[8px] text-[11px] uppercase tracking-[0.18em] text-white/50">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
