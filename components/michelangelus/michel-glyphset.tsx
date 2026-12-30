import { useState } from "react";

export interface MichelGlyphsetProps { headline?: string; body?: string; }

const SETS: Record<string, string[]> = {
  Uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),
  Lowercase: "abcdefghijklmnopqrstuvwxyz".split(""),
  "Numbers & fractions": ["0","1","2","3","4","5","6","7","8","9","½","¼","¾","⅓","⅔","%"],
  Ligatures: ["ff","ffi","ffh","ffb","ffj","ffk","ffl","fft","fi","fl","st","ct"],
  Punctuation: [".",",",";",":","?","!","—","–","(",")","[","]","“","”","‘","’"],
  Symbols: ["&","@","†","‡","§","¶","✝","☧","→","←","↑","↓","€","$","£","¥"],
};

export default function MichelGlyphset({ headline = "A glyph system for many languages", body = "Latin characters adapted across languages, with ligatures, stylistic alternates, contextual forms, fractions, arrows, currencies and historical religious marks — crosses, Chi-Rho and liturgical symbols." }: MichelGlyphsetProps) {
  const names = Object.keys(SETS);
  const [tab, setTab] = useState(names[0]);
  const [glyph, setGlyph] = useState("A");
  return (
    <section className="w-full bg-[#EDEDE9] text-[#171717]" style={{ fontFamily: "Michelangelus, Georgia, 'Times New Roman', serif" }}>
      <div className="mx-auto max-w-[1440px] px-[16px] py-[80px] md:px-[40px] md:py-[120px]">
        <p className="mb-[18px] text-[13px] uppercase tracking-[0.22em] text-[#5B74EB]">Glyphset</p>
        <div className="grid gap-[32px] lg:grid-cols-[1fr_320px]">
          <div>
            <h2 className="max-w-[760px] text-[clamp(36px,4.4vw,62px)] leading-[1.05]">{headline}</h2>
            <p className="mt-[22px] max-w-[620px] text-[17px] leading-[1.6] text-[#4D4D4D]">{body}</p>
            <div className="mt-[36px] flex flex-wrap gap-[8px]" role="group" aria-label="Glyph categories">
              {names.map((n) => (
                <button key={n} type="button" onClick={() => { setTab(n); setGlyph(SETS[n][0]); }} aria-pressed={tab === n}
                  className={"rounded-full border px-[16px] py-[8px] text-[14px] italic transition " + (tab === n ? "border-[#171717] bg-[#171717] text-[#FDD9FF]" : "border-[#171717]/25 hover:border-[#5B74EB] hover:text-[#5B74EB]")}>{n}</button>
              ))}
            </div>
            <div className="mt-[24px] grid grid-cols-4 gap-[8px] sm:grid-cols-6 md:grid-cols-8">
              {SETS[tab].map((g) => (
                <button key={g} type="button" onClick={() => setGlyph(g)} aria-pressed={glyph === g}
                  className={"flex aspect-square items-center justify-center rounded-[6px] border text-[30px] transition " + (glyph === g ? "border-[#5B74EB] bg-[#5B74EB] text-white" : "border-[#171717]/12 bg-[#F5F5F5] hover:border-[#FF80EB]")}>{g}</button>
              ))}
            </div>
          </div>
          <aside className="flex flex-col items-center justify-center rounded-[8px] bg-[#171717] px-[24px] py-[40px] text-center text-[#F5F5F5]">
            <p className="text-[12px] uppercase tracking-[0.22em] text-[#FF9CEF]">Selected glyph</p>
            <p className="my-[16px] text-[160px] leading-none">{glyph}</p>
            <p className="text-[15px] italic text-white/60">{tab} · Michelangelus Regular</p>
            <span className="mt-[20px] rounded-full bg-[#B2FFD0] px-[14px] py-[5px] text-[13px] text-[#171717]">500+ glyphs total</span>
          </aside>
        </div>
      </div>
    </section>
  );
}
