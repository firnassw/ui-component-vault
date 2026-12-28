import { useState } from "react";
import { Plus } from "lucide-react";

interface LightPrinciplesProps { heading?: string; }

const PRINCIPLES = [
  { title: "More Human, Not Less.", body: "Machines should amplify what people do best — judgement, care and craft — never flatten it." },
  { title: "Open Progress.", body: "Research shared in the open compounds faster than secrets. We publish, release and invite scrutiny." },
  { title: "Restrained Capability.", body: "Power with limits: systems that know when to stop, ask, or hand control back to a person." },
];

export default function LightPrinciples({ heading = "What Guides Us" }: LightPrinciplesProps) {
  const [active, setActive] = useState(0);
  return (
    <section style={{ fontFamily: "'Geist','Helvetica Neue',Arial,sans-serif" }} className="bg-[#E3E2E0] px-4 py-20 text-[#101214] md:px-6 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#596375]">
          <span>04 / Principles</span><span className="hidden sm:block">Three rules, no exceptions</span>
        </div>
        <h2 className="mt-8 text-[clamp(40px,6.5vw,96px)] font-medium leading-[0.98] tracking-[-0.03em]">{heading}</h2>
        <div className="mt-12">
          {PRINCIPLES.map((p, i) => {
            const isActive = active === i;
            return (
              <button
                key={p.title}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className="grid w-full gap-3 border-t border-[#C9C3C8] py-7 text-left last:border-b md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <span style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className={`flex items-center gap-2 text-[12px] md:col-span-2 ${isActive ? "text-[#F13426]" : "text-[#596375]"}`}>
                  <span className={`h-2 w-2 rounded-full ${isActive ? "bg-[#F13426]" : "bg-[#C9C3C8]"}`} />0{i + 1}
                </span>
                <span className={`text-[clamp(28px,4.5vw,60px)] font-medium leading-none tracking-[-0.03em] transition md:col-span-6 ${isActive ? "translate-x-2" : "text-[#596375]"}`}>
                  {p.title}
                </span>
                <span className={`flex items-start justify-between gap-4 text-[16px] leading-[1.45] text-[#596375] md:col-span-4 ${isActive ? "opacity-100" : "opacity-60"}`}>
                  {p.body}
                  <Plus size={18} className={`mt-1 shrink-0 transition ${isActive ? "rotate-45 text-[#F13426]" : ""}`} />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
