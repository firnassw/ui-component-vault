import { useState } from "react";
import { Minus, Plus } from "lucide-react";

interface VonderFeaturesProps { title?: string; subtitle?: string; }

const ITEMS = [
  { t: "Choose your AI", d: "Bring the model you trust, or use the one built in. Switch any time — your memory graph, notes and preferences come with you." },
  { t: "Organize Your Thoughts", d: "Speak a half-formed idea and find it filed, linked and summarised later. Morning brief, daily summary, weekly reflection — without opening an app." },
  { t: "Music, Calls and News", d: "Rich open-ear stereo for music and calls, headlines read only when you ask. Your ears stay open to the room around you." },
  { t: "Your Data Stays Yours", d: "Encrypted by default, exportable in full, deletable in one tap. No ads, no sale of data, no training on your life without consent." },
];

export default function VonderFeatures({ title = "Phones connected us.", subtitle = "What you will love" }: VonderFeaturesProps) {
  const [open, setOpen] = useState(1);
  return (
    <section style={{ fontFamily: "'Zalando Sans',Helvetica,Arial,sans-serif" }} className="bg-[#EFEEE9] px-4 py-20 text-[#0F0F0F] md:px-6 md:py-32">
      <div className="mx-auto max-w-[1440px]">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#0F0F0F]/50">06 — Why VONDER</p>
        <h2 style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="mt-6 max-w-[1000px] text-[clamp(42px,6vw,88px)] leading-[0.98]">
          {title} <em className="italic text-[#0F0F0F]/55">Now, look up.</em>
        </h2>
        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="text-[clamp(28px,3vw,42px)] italic leading-[1.1]">{subtitle}</p>
            <p className="mt-5 max-w-[340px] text-[16px] leading-[1.65] text-[#0F0F0F]/65">Four things, done quietly and well — instead of forty notifications done loudly.</p>
            <span className="mt-8 block h-2.5 w-2.5 rounded-full bg-[#0034DE]" />
          </div>
          <div className="lg:col-span-8">
            {ITEMS.map((it, i) => (
              <div key={it.t} className="border-t border-[#0F0F0F]/20 last:border-b">
                <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center gap-5 py-7 text-left">
                  <span className="text-[12px] tracking-[0.16em] text-[#0F0F0F]/45">0{i + 1}</span>
                  <span style={{ fontFamily: "'GT Canon',Georgia,serif" }} className={`text-[clamp(28px,3.6vw,48px)] leading-none transition ${open === i ? "" : "text-[#0F0F0F]/45"}`}>{it.t}</span>
                  <span className={`ml-auto grid h-11 w-11 shrink-0 place-items-center rounded-full border transition ${open === i ? "border-[#0F0F0F] bg-[#0F0F0F] text-[#EFEEE9]" : "border-[#0F0F0F]/30"}`}>
                    {open === i ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                {open === i && <p className="max-w-[640px] pb-8 pl-[52px] pr-4 text-[17px] leading-[1.65] text-[#0F0F0F]/70">{it.d}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
