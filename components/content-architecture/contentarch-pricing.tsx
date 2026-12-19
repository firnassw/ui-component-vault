// Pricing — rebuild bersih (clean room) dari section The Content Architecture; teks placeholder, tanpa aset asli.
// Perkiraan: ilustrasi bangunan diganti karakter mono ASCII dan harga adalah placeholder.

import { useState } from "react";
import { Check } from "lucide-react";

export type ContentArchPricingProps = { title?: string; label?: string; features?: string[]; ctaLabel?: string; terms?: string };

const EDITIONS = {
  "NEXT.JS": { price: "$149", was: "$249", save: "SAVE 40%" },
  ASTRO: { price: "$129", was: "$199", save: "SAVE 35%" },
} as const;

const BUILDING = ["        /\\        ", "       /  \\       ", "      /____\\      ", "     | [] [] |    ", "     | [] [] |    ", "     |  __   |    ", "     | |  |  |    ", "  ___|_|__|__|___ ", "  CONTENT TOWER   "].join("\n");

export default function ContentArchPricing({ title = "One ticket, the whole kit", label = "PRICING — ONE-TIME", features = ["Full source code", "Editor and blocks", "Deployment presets", "Documentation", "Lifetime updates"], ctaLabel = "GET ACCESS", terms = "Placeholder terms: one-time payment, use on your own projects, taxes may apply." }: ContentArchPricingProps) {
  const [edition, setEdition] = useState<keyof typeof EDITIONS>("NEXT.JS");
  const current = EDITIONS[edition];
  return (
    <section className="font-tca bg-[#F1EEE4] px-6 py-20 text-[#1B1B1B] md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#8A8578]">{label}</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">{title}</h2>
        <div className="relative mt-12 grid overflow-hidden rounded-md border border-dotted border-[#8A8578] md:grid-cols-2">
          <div className="bg-[#1B1B1B] p-8 text-[#F1EEE4] md:p-12">
            <div className="flex overflow-hidden rounded-sm border border-dotted border-[#8A8578] font-mono text-[11px] uppercase tracking-widest">
              {(Object.keys(EDITIONS) as (keyof typeof EDITIONS)[]).map((e) => (
                <button key={e} onClick={() => setEdition(e)} className={`flex-1 px-4 py-2 ${edition === e ? "bg-[#F1EEE4] text-[#1B1B1B]" : "hover:bg-[#E4DFD2] hover:text-[#1B1B1B]"}`}>{e}</button>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-end gap-4">
              <p className="text-7xl font-semibold leading-none tracking-tight md:text-8xl">{current.price}</p>
              <p className="pb-2 font-mono text-sm text-[#8A8578] line-through">{current.was}</p>
              <span className="mb-2 rounded-full bg-[#FF7A00] px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#FFFFFF]">{current.save}</span>
            </div>
            <ul className="mt-8 space-y-3 font-mono text-[12px] uppercase tracking-wider">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-3"><Check className="h-4 w-4 text-[#FF7A00]" /> {f}</li>
              ))}
            </ul>
            <a href="#" className="mt-10 block rounded-md bg-[#F1EEE4] px-6 py-4 text-center font-mono text-[11px] uppercase tracking-widest text-[#1B1B1B] hover:bg-[#FF7A00] hover:text-[#FFFFFF]">{ctaLabel} — {edition}</a>
          </div>
          <div className="relative flex flex-col items-center justify-center bg-[#FFFFFF] p-8 md:p-12">
            <pre className="font-mono text-[13px] leading-5 text-[#1B1B1B]" aria-hidden="true">{BUILDING}</pre>
            <p className="mt-8 max-w-xs text-center font-mono text-[10px] uppercase leading-5 tracking-widest text-[#8A8578]">{terms}</p>
          </div>
          <span className="pointer-events-none absolute inset-y-0 left-1/2 hidden border-l border-dashed border-[#8A8578] md:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
