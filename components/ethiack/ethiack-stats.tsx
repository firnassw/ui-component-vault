// Stats — rebuild bersih (clean room) dari section Ethiack; teks placeholder, tanpa aset asli.
// Perkiraan: pola pixel/scanline dan ilustrasi diganti CSS/div, bukan gambar situs asli.

import { ArrowUpRight } from "lucide-react";

export type EthiackStat = { value: string; label: string; tone: "white" | "dark" | "green" };
export type EthiackStatsProps = { eyebrow?: string; title?: string; paragraph?: string; stats?: EthiackStat[]; linkLabel?: string };
const TONES = { white: "bg-[#FFFFFF] text-[#041613]", dark: "bg-[#07110F] text-[#FFFFFF] border border-[#FFFFFF]/10", green: "bg-[#63F28A] text-[#041613]" };

export default function EthiackStats({ eyebrow = "Why it matters", title = "Exposure, measured", paragraph = "Placeholder paragraph explaining how continuous testing turns unknown exposure into numbers a team can act on.", stats = [{ value: "24/7", label: "continuous testing window", tone: "green" }, { value: "3.2x", label: "faster validation of findings", tone: "white" }, { value: "90%", label: "of shadow assets surfaced", tone: "dark" }, { value: "14d", label: "median time to first fix", tone: "white" }, { value: "0", label: "agents to install on hosts", tone: "dark" }], linkLabel = "Know more" }: EthiackStatsProps) {
  return (
    <section className="font-ethiack bg-[#041613] px-6 py-20 text-[#FFFFFF] md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-[#63F28A]">{"// "}{eyebrow}</p>
        <div className="mt-6 grid gap-8 md:grid-cols-2 md:items-end">
          <h2 className="font-ethiack-pixel text-4xl uppercase leading-tight md:text-5xl">{title}</h2>
          <p className="max-w-md leading-relaxed text-[#FFFFFF]/70">{paragraph}</p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {stats.map((s, i) => (
            <article key={s.label} className={`rounded-[20px] p-8 ${TONES[s.tone]} ${i === 0 ? "md:row-span-2 md:flex md:min-h-[340px] md:flex-col md:justify-end" : ""} ${i === 4 ? "md:col-span-2" : ""}`}>
              <p className="font-ethiack-pixel text-6xl leading-none md:text-7xl">{s.value}</p>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.25em] opacity-70">{s.label}</p>
            </article>
          ))}
        </div>
        <a href="#" className="mt-10 inline-flex items-center gap-2 font-semibold text-[#CFF7D8] hover:text-[#63F28A]">{linkLabel}<ArrowUpRight className="h-4 w-4" /></a>
      </div>
    </section>
  );
}
