// FAQ — clean-room rebuild of the Autopilot questions section; placeholder answers.
import { useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";

export interface AutopilotFaqItem {
  question: string;
  answer: string;
}

export interface AutopilotFaqProps {
  headline?: string;
  showingLabel?: string;
  viewAllLabel?: string;
  items?: AutopilotFaqItem[];
}

const FONT = "'FK Grotesk', Inter, Helvetica, Arial, sans-serif";

export default function AutopilotFaq({
  headline = "Most Asked Questions.",
  showingLabel = "Showing 5 out of 20 items",
  viewAllLabel = "View all",
  items = [
    { question: "Which brokerages can I connect?", answer: "Connect a supported brokerage account in a few taps. Your assets stay in your own account — Autopilot only mirrors the Pilot's trades." },
    { question: "What is a Pilot?", answer: "A Pilot is an investor who publishes a fund on Autopilot. Subscribers can automatically copy the Pilot's portfolio in their own brokerage account." },
    { question: "Why doesn't my balance match the Pilot's?", answer: "Small differences are normal: trade timing, fractional shares, fees, and cash held back for settlement can make balances drift slightly." },
    { question: "Where does my money go?", answer: "Your money never leaves your brokerage account. Subscriptions pay the Pilot for access to their strategy; investments stay under your name." },
    { question: "When do trades start?", answer: "Trades begin after your account is connected and funded, typically on the next market session after you subscribe to a Pilot." },
  ],
}: AutopilotFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section style={{ fontFamily: FONT }} className="bg-[#0D0D0D] px-4 py-16 text-[#F1F2F3] md:px-10 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="text-[40px] font-medium leading-[1.0] tracking-tight md:text-[64px]">{headline}</h2>
          <p className="mt-4 text-[12px] uppercase tracking-[0.16em] text-[#DCDDE0]">{showingLabel}</p>
        </div>
        <a href="#" className="inline-flex items-center gap-2 rounded-full border border-[#222222] bg-[#141414] px-6 py-3 text-[14px] font-medium transition hover:border-[#F1F2F3]">
          {viewAllLabel} <ArrowRight className="h-4 w-4" />
        </a>
      </div>

      <div className="mt-12">
        {items.map((item, i) => {
          const open = openIndex === i;
          return (
            <div key={item.question} className={`border-t border-[#222222] ${i === items.length - 1 ? "border-b" : ""}`}>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : i)}
                aria-expanded={open}
                className="flex w-full items-center gap-4 py-6 text-left"
              >
                <span className="hidden text-[11px] font-medium tabular-nums text-[#DCDDE0] sm:block">0{i + 1}</span>
                <span className={`text-[20px] font-medium tracking-tight md:text-[26px] ${open ? "text-[#F1F2F3]" : "text-[#DCDDE0]"}`}>{item.question}</span>
                <span className={`ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition ${open ? "border-[#3CBE69] bg-[#3CBE69] text-[#0D0D0D]" : "border-[#222222] bg-[#141414]"}`}>
                  {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
              {open && <p className="max-w-[720px] pb-7 text-[15px] leading-relaxed text-[#DCDDE0] sm:pl-10">{item.answer}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
