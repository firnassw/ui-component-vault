import { useState } from "react";
import { ArrowRight } from "lucide-react";

interface LightScalingProps { title?: string; body?: string; }

const TOKENS = ["reach", "grasp", "lift", "turn", "place", "release"];

export default function LightScaling({
  title = "Scaling Action Like Language",
  body = "Language models learned from text at scale. We believe action can scale the same way: Universal Action Representations compress human behaviour into a shared vocabulary that many robot bodies can read, practise and improve.",
}: LightScalingProps) {
  const [active, setActive] = useState(1);
  return (
    <section style={{ fontFamily: "'Geist','Helvetica Neue',Arial,sans-serif" }} className="bg-[#E6DFE4] px-4 py-20 text-[#101214] md:px-6 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#596375]">
          <span><span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#F13426]" />APT — Action Pretraining</span>
          <span className="hidden sm:block">01 / Scaling</span>
        </div>
        <h2 className="mt-8 max-w-[1000px] text-[clamp(40px,6.5vw,96px)] font-medium leading-[0.98] tracking-[-0.03em]">{title}</h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <p className="max-w-[560px] text-[18px] leading-[1.45] text-[#596375] lg:col-span-5">{body}</p>
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              {TOKENS.map((t, i) => (
                <span key={t} className="flex items-center gap-2">
                  <button
                    onMouseEnter={() => setActive(i)}
                    onClick={() => setActive(i)}
                    style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }}
                    className={`rounded-full border px-4 py-2 text-[13px] transition ${active === i ? "border-[#F13426] bg-[#F13426] text-[#E3E2E0]" : "border-[#C9C3C8] bg-[#E3E2E0] hover:border-[#101214]"}`}
                  >
                    {t}
                  </button>
                  {i < TOKENS.length - 1 && <ArrowRight size={14} className="text-[#B8A5B8]" />}
                </span>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-[#C9C3C8] bg-[#C9C3C8]">
              {[["Human data", "demonstrations"], ["Action tokens", "one vocabulary"], ["Many bodies", "shared policy"]].map(([a, b], i) => (
                <div key={a} className={`p-5 ${i === 1 ? "bg-[#DED4E6]" : "bg-[#E3E2E0]"}`}>
                  <p style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className="text-[11px] uppercase tracking-[0.14em] text-[#596375]">0{i + 1}</p>
                  <p className="mt-6 text-[20px] font-medium tracking-[-0.02em]">{a}</p>
                  <p className="mt-1 text-[14px] text-[#596375]">{b}</p>
                </div>
              ))}
            </div>
            <p style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className="mt-4 text-[11px] uppercase tracking-[0.14em] text-[#596375]">
              token[{active}] = "{TOKENS[active]}" · x: {230 + active * 90} y: 120
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
