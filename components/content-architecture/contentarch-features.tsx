// Features — rebuild bersih (clean room) dari section The Content Architecture; teks placeholder, tanpa aset asli.
// Perkiraan: daftar fitur adalah placeholder generik dengan indentasi zig-zag dan minimap div.

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

export type ContentArchFeaturesProps = { title?: string; subtitle?: string; features?: { title: string; body: string }[] };

const DEFAULT_FEATURES = [
  "Structured content model", "Visual editor blocks", "Draft and preview flow", "Media library", "Search and filtering",
  "Roles and permissions", "Version history", "Localization ready", "API and webhooks", "Deployment presets",
].map((title) => ({ title, body: "Placeholder detail explaining this capability in one or two calm sentences for the reader." }));

export default function ContentArchFeatures({ title = "Everything the content layer needs", subtitle = "Placeholder paragraph introducing the ten capabilities listed below, from modelling to deployment.", features = DEFAULT_FEATURES }: ContentArchFeaturesProps) {
  const [open, setOpen] = useState(0);
  return (
    <section className="font-tca relative bg-[#1B1B1B] px-6 py-20 text-[#F1EEE4] md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-start justify-between gap-8">
          <div>
            <h2 className="max-w-2xl text-4xl font-semibold leading-[1.02] tracking-tight md:text-6xl">{title}</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-[#8A8578]">{subtitle}</p>
          </div>
          <div className="hidden shrink-0 flex-col gap-1.5 rounded-sm border border-dotted border-[#8A8578] p-3 md:flex" aria-hidden="true">
            {features.map((f, i) => (
              <span key={f.title} className={`h-1 rounded-full ${i === open ? "w-10 bg-[#FF7A00]" : i % 2 ? "w-6 bg-[#8A8578]" : "w-8 bg-[#E4DFD2]"}`} />
            ))}
          </div>
        </div>
        <div className="mt-14">
          {features.map((feature, i) => (
            <div key={feature.title} className={`border-t border-dotted border-[#8A8578] py-5 ${i % 2 ? "md:pl-24" : "md:pr-24"}`}>
              <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-baseline gap-5 text-left">
                <span className="font-mono text-[11px] tracking-widest text-[#FF7A00]">{String(i + 1).padStart(3, "0")}</span>
                <span className="flex-1 font-mono text-sm uppercase tracking-widest md:text-base">{feature.title}</span>
                {open === i ? <Minus className="h-4 w-4 shrink-0" /> : <Plus className="h-4 w-4 shrink-0" />}
              </button>
              {open === i && <p className="mt-3 max-w-xl pl-12 leading-relaxed text-[#8A8578]">{feature.body}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
