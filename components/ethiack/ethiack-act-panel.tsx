// EthiackActPanel — rebuild bersih (clean room) dari section Ethiack; teks placeholder, tanpa aset asli.
// Perkiraan: pola pixel/scanline dan ilustrasi diganti CSS/div, bukan gambar situs asli.

import { Wrench, ShieldCheck, Rocket } from "lucide-react";

export type EthiackActPanelFeature = { title: string; text: string };
export type EthiackActPanelProps = { eyebrow?: string; code?: string; title?: string; description?: string; features?: EthiackActPanelFeature[] };
const ICONS = [Wrench, ShieldCheck, Rocket];

export default function EthiackActPanel({ eyebrow = "Stay secure", code = "ACT", title = "Act on what matters first", description = "Placeholder description about prioritised fixes, retests, and closing the loop until exposure is gone.", features = [{ title: "Prioritised fixes", text: "Placeholder text on ranking work by real-world risk." }, { title: "Guided remediation", text: "Placeholder text on clear steps for every finding." }, { title: "Automatic retest", text: "Placeholder text on verifying each fix is complete." }] }: EthiackActPanelProps) {
  return (
    <section className="font-ethiack bg-[#041613] px-6 py-20 text-[#FFFFFF] md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.35em] text-[#CFF7D8]">{"// "}{eyebrow}</p>
        <div className="relative overflow-hidden rounded-3xl bg-[#0B3D2A] p-8 md:p-14" style={{ backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,0.06) 0 12px, transparent 12px 24px)" }}>
          <div className="grid gap-10 md:grid-cols-[auto_1fr] md:items-start">
            <h2 className="font-ethiack-pixel text-7xl leading-none md:text-[120px]">{code}</h2>
            <div>
              <h3 className="max-w-xl text-3xl font-semibold leading-tight md:text-4xl">{title}</h3>
              <p className="mt-5 max-w-xl leading-relaxed text-[#FFFFFF]/75">{description}</p>
            </div>
          </div>
          <div className="mt-14 grid gap-8 border-t border-[#FFFFFF]/20 pt-10 md:grid-cols-3">
            {features.map((f, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <article key={f.title}>
                  <span className="grid h-12 w-12 place-items-center rounded-[16px] bg-[#07110F]/40"><Icon className="h-6 w-6 text-[#63F28A]" /></span>
                  <h4 className="mt-5 text-xl font-semibold">{f.title}</h4>
                  <p className="mt-2 leading-relaxed text-[#FFFFFF]/70">{f.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
