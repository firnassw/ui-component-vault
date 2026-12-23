// Loopsii Cost — clean-room rebuild of "Your workflow shouldn't cost this much" stack comparison.

import { useState } from "react";
import { ArrowRight, Check, Copy, FileText, Mic, NotebookPen, Receipt, Timer, Video } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type LoopsiiCostProps = {
  heading?: string;
  tools?: { name: string; role: string; price: number }[];
  loopsiiPrice?: number;
};

const FONT = "Saans, Inter, Helvetica, Arial, sans-serif";
const MONO = "'Geist Mono', ui-monospace, SFMono-Regular, monospace";
const HAND = "Caveat, cursive";

const ICONS: LucideIcon[] = [NotebookPen, Video, Receipt, Timer, FileText, Mic];
const TAX = [
  "pick the client & project again",
  "copy the scope into the contract",
  "log the call time by hand",
  "re-type the hours on the invoice",
];

export default function LoopsiiCost({
  heading = "Your workflow shouldn't cost this much",
  tools = [
    { name: "Notes app", role: "Docs & task lists", price: 120 },
    { name: "Recorder", role: "Screen recordings", price: 180 },
    { name: "Invoicer", role: "Invoices & contracts", price: 228 },
    { name: "Time tracker", role: "Time tracking", price: 108 },
    { name: "Meeting notes", role: "AI meeting notes", price: 168 },
    { name: "Dictation", role: "Voice dictation", price: 144 },
  ],
  loopsiiPrice = 120,
}: LoopsiiCostProps) {
  const [dropped, setDropped] = useState<string[]>([]);
  const total = tools.reduce((sum, t) => sum + t.price, 0);
  const saved = tools.filter((t) => dropped.includes(t.name)).reduce((sum, t) => sum + t.price, 0);

  const toggle = (name: string) =>
    setDropped((d) => (d.includes(name) ? d.filter((x) => x !== name) : [...d, name]));

  return (
    <section style={{ fontFamily: FONT }} className="overflow-hidden rounded-[28px] bg-[#F6F6F4] px-6 py-14 text-[#1C1C1A] sm:px-10 sm:py-20">
      <div className="mx-auto max-w-[760px] text-center">
        <p style={{ fontFamily: MONO }} className="inline-flex items-center gap-2 rounded-full bg-[#F6D0C7] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em]">
          <Copy className="h-3.5 w-3.5" /> the copy-paste tax
        </p>
        <h2 className="mt-6 text-[clamp(34px,5.5vw,60px)] font-semibold leading-[1.04] tracking-[-0.03em]">{heading}</h2>
        <p className="mx-auto mt-5 max-w-[520px] text-[17px] leading-relaxed text-[#73736E]">
          Six subscriptions, six logins, and you in the middle keeping them in sync. Tap a tool to drop it.
        </p>
      </div>

      <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-[1.25fr_auto_1fr]">
        {/* old stack */}
        <div className="rounded-[24px] border border-[#1C1C1A]/10 bg-[#FFFFFF] p-5 sm:p-7">
          <ul className="divide-y divide-[#E8E8E3]">
            {tools.map((tool, i) => {
              const Icon = ICONS[i % ICONS.length];
              const gone = dropped.includes(tool.name);
              return (
                <li key={tool.name}>
                  <button type="button" onClick={() => toggle(tool.name)} aria-pressed={gone} className="flex w-full items-center gap-4 py-3.5 text-left">
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] transition ${gone ? "bg-[#E2F298] text-[#0F6E57]" : "bg-[#E8E8E3] text-[#73736E]"}`}>
                      {gone ? <Check className="h-5 w-5" strokeWidth={2.8} /> : <Icon className="h-5 w-5" strokeWidth={2.1} />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block text-[16px] font-semibold ${gone ? "text-[#9E9E96] line-through" : ""}`}>{tool.name}</span>
                      <span className="block text-[13px] text-[#73736E]">{tool.role}</span>
                    </span>
                    <span style={{ fontFamily: MONO }} className={`text-[15px] font-medium ${gone ? "text-[#0F6E57]" : ""}`}>
                      ${tool.price}/yr
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 flex flex-wrap items-end justify-between gap-3 rounded-[16px] bg-[#1C1C1A] px-5 py-4 text-[#F6F6F4]">
            <div>
              <p className="text-[13px] text-[#9E9E96]">Old stack total</p>
              <p className="text-[30px] font-semibold leading-none">
                ${total - saved}
                <span className="text-[15px] font-medium text-[#9E9E96]">+ a year</span>
              </p>
            </div>
            <p style={{ fontFamily: MONO }} className="text-right text-[11px] uppercase leading-relaxed tracking-[0.14em] text-[#9E9E96]">
              {tools.length - dropped.length} logins left
              <br />
              <span className="text-[#C4F041]">you keep them in sync</span>
            </p>
          </div>
        </div>

        {/* copy-paste tax notes */}
        <div className="flex flex-row flex-wrap items-center justify-center gap-2 lg:w-[190px] lg:flex-col lg:gap-3">
          {TAX.map((line, i) => (
            <p
              key={line}
              style={{ fontFamily: HAND, transform: `rotate(${[-3, 2, -2, 3][i]}deg)` }}
              className="rounded-[6px] bg-[#F6D0C7] px-3.5 py-2.5 text-center text-[21px] font-semibold leading-[1.05] shadow-[0_10px_24px_rgba(28,28,26,0.12)]"
            >
              {line}
            </p>
          ))}
          <ArrowRight className="hidden h-6 w-6 rotate-90 text-[#9E9E96] lg:block lg:rotate-0" />
        </div>

        {/* loopsii card */}
        <div className="flex flex-col rounded-[24px] bg-[#C4F041] p-6 text-[#1C1C1A] sm:p-8">
          <p style={{ fontFamily: MONO }} className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#0F6E57]">
            Your whole stack, in one app
          </p>
          <h3 className="mt-3 text-[30px] font-semibold leading-[1.08] tracking-[-0.02em]">
            Everything on it, connected.
          </h3>
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {["Client project", "Call", "Notes", "Tasks", "Hours", "Invoice", "Recording"].map((chip) => (
              <li key={chip} className="rounded-full bg-[#1C1C1A] px-3 py-1.5 text-[12px] font-semibold text-[#F6F6F4]">{chip}</li>
            ))}
          </ul>
          <div className="mt-auto pt-8">
            <p className="flex items-baseline gap-1">
              <span className="text-[20px] font-semibold">$</span>
              <span className="text-[64px] font-semibold leading-none tracking-[-0.03em]">{loopsiiPrice}</span>
              <span className="text-[16px] font-medium">/yr</span>
            </p>
            <p className="mt-2 text-[14px] leading-relaxed">
              All of the above. {saved > 0 ? `You've already dropped $${saved} of subscriptions.` : "One login, one bill, no syncing."}
            </p>
            <button type="button" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1C1A] px-6 py-3.5 text-[15px] font-semibold text-[#F6F6F4] transition hover:bg-[#0F6E57]">
              Try it free for 14 days <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
            </button>
          </div>
        </div>
      </div>

      <p className="mx-auto mt-10 max-w-[640px] text-center text-[15px] leading-relaxed text-[#73736E]">
        <strong className="font-semibold text-[#1C1C1A]">Move in without leaving anything behind.</strong>{" "}
        Bring your recordings, meeting notes, docs and hours with you — dates, projects and links intact. Import twice, get no duplicates.
      </p>
    </section>
  );
}
