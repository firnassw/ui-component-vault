// Loopsii Pricing — clean-room rebuild of "One Plan. Everything included." with billing toggle.

import { useState } from "react";
import { ArrowRight, Check, CreditCard, Sparkles } from "lucide-react";

export type LoopsiiPricingProps = {
  heading?: string;
  monthlyPrice?: number;
  yearlyPrice?: number;
  included?: string[];
  ctaLabel?: string;
};

const FONT = "Saans, Inter, Helvetica, Arial, sans-serif";
const MONO = "'Geist Mono', ui-monospace, SFMono-Regular, monospace";
const HAND = "Caveat, cursive";

export default function LoopsiiPricing({
  heading = "One Plan. Everything included.",
  monthlyPrice = 12,
  yearlyPrice = 10,
  included = [
    "Unlimited projects, clients & time tracking",
    "Meeting and screen recording with AI summaries",
    "Dictation in any app on your Mac or PC",
    "Tasks, invoices & client management",
    "AI assistant to manage your workflow",
  ],
  ctaLabel = "Try it free for 14 days",
}: LoopsiiPricingProps) {
  const [yearly, setYearly] = useState(true);
  const price = yearly ? yearlyPrice : monthlyPrice;
  const saving = Math.round((1 - yearlyPrice / monthlyPrice) * 100);

  return (
    <section style={{ fontFamily: FONT }} className="overflow-hidden rounded-[28px] bg-[#F6F6F4] px-6 py-14 text-[#1C1C1A] sm:px-10 sm:py-20">
      <div className="mx-auto max-w-[720px] text-center">
        <p style={{ fontFamily: MONO }} className="inline-flex items-center gap-2 rounded-full bg-[#E2F298] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#0F6E57]">
          <Sparkles className="h-3.5 w-3.5" /> Pricing
        </p>
        <h2 className="mt-6 text-[clamp(34px,5.5vw,60px)] font-semibold leading-[1.04] tracking-[-0.03em]">{heading}</h2>
        <p className="mx-auto mt-5 max-w-[480px] text-[17px] leading-relaxed text-[#73736E]">
          No tiers to decode, no add-ons to unlock. The whole loop, one price.
        </p>

        {/* toggle */}
        <div className="mt-9 inline-flex items-center rounded-full border border-[#1C1C1A]/12 bg-[#FFFFFF] p-1.5" role="group" aria-label="Billing period">
          <button
            type="button"
            onClick={() => setYearly(false)}
            aria-pressed={!yearly}
            className={`rounded-full px-6 py-2.5 text-[15px] font-semibold transition ${!yearly ? "bg-[#1C1C1A] text-[#F6F6F4]" : "text-[#73736E] hover:text-[#1C1C1A]"}`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setYearly(true)}
            aria-pressed={yearly}
            className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[15px] font-semibold transition ${yearly ? "bg-[#1C1C1A] text-[#F6F6F4]" : "text-[#73736E] hover:text-[#1C1C1A]"}`}
          >
            Yearly
            <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${yearly ? "bg-[#C4F041] text-[#1C1C1A]" : "bg-[#E2F298] text-[#0F6E57]"}`}>
              Save {saving}%
            </span>
          </button>
        </div>
      </div>

      {/* plan card */}
      <div className="relative mx-auto mt-12 max-w-[860px]">
        <p style={{ fontFamily: HAND }} className="absolute -top-9 left-4 z-10 -rotate-3 text-[25px] text-[#0F6E57] sm:left-10">
          less than one coffee a month
        </p>
        <div className="grid overflow-hidden rounded-[26px] border border-[#1C1C1A]/10 bg-[#FFFFFF] shadow-[0_32px_80px_rgba(28,28,26,0.13)] md:grid-cols-[1fr_1.15fr]">
          <div className="bg-[#1C1C1A] p-8 text-[#F6F6F4] sm:p-10">
            <p style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.16em] text-[#9E9E96]">
              {yearly ? "Yearly plan" : "Monthly plan"}
            </p>
            <p className="mt-5 flex items-baseline gap-1.5">
              <span className="text-[24px] font-semibold text-[#C4F041]">$</span>
              <span key={price} className="text-[84px] font-semibold leading-none tracking-[-0.04em] tabular-nums">{price}</span>
              <span className="text-[16px] text-[#9E9E96]">/ month</span>
            </p>
            <p className="mt-3 text-[14px] text-[#9E9E96]">
              {yearly ? `billed $${yearlyPrice * 12} yearly` : "billed monthly, cancel anytime"}
            </p>
            <button type="button" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C4F041] px-6 py-4 text-[16px] font-semibold text-[#1C1C1A] transition hover:bg-[#E2F298]">
              {ctaLabel} <ArrowRight className="h-4.5 w-4.5" strokeWidth={2.6} />
            </button>
            <p className="mt-4 flex items-center justify-center gap-2 text-[13px] text-[#9E9E96]">
              <CreditCard className="h-4 w-4" /> No card needed to start
            </p>
          </div>

          <div className="p-8 sm:p-10">
            <h3 style={{ fontFamily: MONO }} className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#73736E]">
              What's included
            </h3>
            <ul className="mt-6 space-y-4">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[16px] leading-snug">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C4F041] text-[#1C1C1A]">
                    <Check className="h-3.5 w-3.5" strokeWidth={3.2} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-[16px] bg-[#F6F6F4] px-5 py-4 text-[14px] leading-relaxed text-[#73736E]">
              Replaces roughly <strong className="font-semibold text-[#1C1C1A]">$948/yr</strong> of separate subscriptions — and the copy-paste between them.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
