// Issue — rebuild bersih (clean room) dari section Ethiack; teks placeholder, tanpa aset asli.
// Perkiraan: pola pixel/scanline dan ilustrasi diganti CSS/div, bukan gambar situs asli.

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

export type EthiackIssuePhrase = { text: string; accent: string };
export type EthiackIssueProps = { label?: string; phrases?: EthiackIssuePhrase[] };

export default function EthiackIssue({ label = "The issue", phrases = [{ text: "UNKNOWN ASSETS", accent: "UNKNOWN" }, { text: "UNPATCHED HOLES", accent: "UNPATCHED" }, { text: "UNSEEN RISK", accent: "UNSEEN" }] }: EthiackIssueProps) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % phrases.length), 3200);
    return () => clearInterval(id);
  }, [phrases.length]);
  const phrase = phrases[active] ?? phrases[0];
  const [before, after] = phrase.text.split(phrase.accent);
  const corners = ["left-3 top-3", "right-3 top-3", "bottom-3 left-3", "bottom-3 right-3"];
  return (
    <section className="font-ethiack bg-[#041613] px-6 py-20 text-[#FFFFFF] md:py-32" style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(207,247,216,0.04) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, rgba(207,247,216,0.04) 0 1px, transparent 1px 32px)" }}>
      <div className="relative mx-auto max-w-6xl border border-[#FFFFFF]/15 px-6 py-20 text-center md:py-28">
        {corners.map((c) => <Plus key={c} className={`absolute h-5 w-5 text-[#63F28A] ${c}`} />)}
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-[#FFFFFF]/60">{"// "}{label}</p>
        <h2 key={phrase.text} className="font-ethiack-pixel mt-8 text-6xl leading-none text-[#CFF7D8] md:text-[120px]">
          {before}<span className="text-[#FF1F2C]">{phrase.accent}</span>{after}
        </h2>
        <div className="mt-12 flex items-center justify-center gap-3">
          {phrases.map((p, i) => (
            <button key={p.text} aria-label={p.text} onClick={() => setActive(i)} className={`h-2.5 rounded-full transition-all ${i === active ? "w-10 bg-[#63F28A]" : "w-2.5 bg-[#FFFFFF]/25 hover:bg-[#FFFFFF]/50"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
