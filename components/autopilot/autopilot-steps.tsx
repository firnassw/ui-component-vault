// Steps — clean-room rebuild of the Autopilot "Launch" steps section; placeholder data, CSS phone mockup.
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export interface AutopilotStep {
  title: string;
  body: string;
}

export interface AutopilotStepsProps {
  eyebrow?: string;
  headline?: string;
  steps?: AutopilotStep[];
  holdings?: { ticker: string; name: string; allocation: number }[];
}

const FONT = "'FK Grotesk', Inter, Helvetica, Arial, sans-serif";

export default function AutopilotSteps({
  eyebrow = "Launch",
  headline = "This is where it gets fun.",
  steps = [
    { title: "Pick your stocks", body: "Choose the companies you believe in from thousands of listed stocks and ETFs." },
    { title: "Set your strategy", body: "Weight each position, write your thesis, and decide how your fund should behave." },
    { title: "Launch your fund", body: "Publish in minutes and let subscribers mirror your portfolio automatically." },
  ],
  holdings = [
    { ticker: "NVDA", name: "NVIDIA", allocation: 32 },
    { ticker: "AAPL", name: "Apple", allocation: 24 },
    { ticker: "GOOG", name: "Alphabet", allocation: 18 },
    { ticker: "AMZN", name: "Amazon", allocation: 14 },
    { ticker: "TSLA", name: "Tesla", allocation: 12 },
  ],
}: AutopilotStepsProps) {
  const [active, setActive] = useState(0);
  const visible = holdings.slice(0, 3 + active);

  return (
    <section style={{ fontFamily: FONT }} className="bg-[#0D0D0D] px-4 py-16 text-[#F1F2F3] md:px-10 md:py-28">
      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#3CBE69]">{eyebrow}</p>
      <h2 className="mt-4 max-w-[720px] text-[40px] font-medium leading-[1.0] tracking-tight md:text-[64px]">{headline}</h2>

      <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          {steps.map((step, i) => (
            <button
              key={step.title}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className={`block w-full border-t border-[#222222] py-6 text-left transition ${i === steps.length - 1 ? "border-b" : ""}`}
            >
              <span className={`text-[11px] font-medium uppercase tracking-[0.2em] ${active === i ? "text-[#3CBE69]" : "text-[#DCDDE0]"}`}>
                Step 0{i + 1}
              </span>
              <span className={`mt-2 flex items-center justify-between text-[26px] font-medium tracking-tight md:text-[34px] ${active === i ? "text-[#F1F2F3]" : "text-[#DCDDE0]"}`}>
                {step.title}
                <ArrowRight className={`h-6 w-6 shrink-0 transition ${active === i ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`} />
              </span>
              {active === i && <span className="mt-3 block max-w-[480px] text-[15px] leading-relaxed text-[#DCDDE0]">{step.body}</span>}
            </button>
          ))}
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-[340px] rounded-[40px] border border-[#222222] bg-[#141414] p-3 shadow-2xl">
            <div className="rounded-[32px] bg-[#0D0D0D] px-5 pb-6 pt-5">
              <div className="mx-auto mb-5 h-1.5 w-16 rounded-full bg-[#222222]" aria-hidden />
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#DCDDE0]">Step 0{active + 1}</p>
              <p className="mt-1 text-[22px] font-medium tracking-tight">{steps[active].title}</p>
              <div className="mt-5 space-y-2">
                {visible.map((h) => (
                  <div key={h.ticker} className="rounded-2xl border border-[#222222] bg-[#151515] px-4 py-3">
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="font-medium tracking-wide">{h.ticker} <span className="font-normal text-[#DCDDE0]">· {h.name}</span></span>
                      <span className="tabular-nums">{h.allocation}%</span>
                    </div>
                    <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#222222]">
                      <div className="h-full rounded-full bg-[#3CBE69]" style={{ width: `${h.allocation * 2.4}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className={`mt-5 flex items-center justify-center gap-2 rounded-full py-3 text-[13px] font-medium ${active === 2 ? "bg-[#3CBE69] text-[#0D0D0D]" : "bg-[#F1F2F3] text-[#0D0D0D]"}`}>
                {active === 2 ? <><Check className="h-4 w-4" /> Fund live</> : <>Continue <ArrowRight className="h-4 w-4" /></>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
