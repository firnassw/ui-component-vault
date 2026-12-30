import { useState } from "react";
import { Check } from "lucide-react";

export interface PryzmPricingProps { headline?: string; body?: string; proMonthly?: string; }

const FREE = ["The full studio and every effect", "PNG export at Preview size, no watermark", "Watermarked video export, at Preview size", "Shareable links & gallery", "Save up to 9 looks"];
const PRO = ["Everything in Free", "Embed a look as live code — Framer, React, HTML", "Watermark-free video", "Small, HD, Full HD, 2K & 4K PNG and video export", "Longer loops at higher frame rates", "Unlimited saved looks", "Pro gallery assets"];

export default function PryzmPricing({ headline = "Free to create. Pro to export without limits.", body = "Go Pro to drop the watermark and unlock Small, HD, Full HD, 2K and 4K, longer loops, and higher frame rates.", proMonthly = "$12" }: PryzmPricingProps) {
  const [yearly, setYearly] = useState(false);
  return (
    <section className="w-full bg-[#0A0A0A] text-[#FAFAFA]" style={{ fontFamily: "Inter, Helvetica, Arial, sans-serif" }}>
      <div className="mx-auto max-w-[1440px] px-[16px] py-[80px] md:px-[40px] md:py-[120px]">
        <p className="mb-[16px] text-[13px] uppercase tracking-[0.2em] text-[#A1A1A1]" style={{ fontFamily: "'Geist Mono', ui-monospace, monospace" }}>Pricing</p>
        <h2 className="max-w-[860px] text-[clamp(36px,4.6vw,64px)] font-semibold leading-[1.05] tracking-[-0.02em]" style={{ fontFamily: "Poppins, Helvetica, Arial, sans-serif" }}>{headline}</h2>
        <p className="mt-[20px] max-w-[620px] text-[16px] leading-[1.65] text-[#A1A1A1]">{body}</p>
        <div className="mt-[36px] inline-flex rounded-full border border-[#262626] bg-[#171717] p-[4px]" role="group" aria-label="Billing period">
          {(["Monthly", "Yearly"] as const).map((label) => {
            const isYearly = label === "Yearly";
            return (
              <button key={label} type="button" onClick={() => setYearly(isYearly)} aria-pressed={yearly === isYearly}
                className={"rounded-full px-[18px] py-[8px] text-[14px] transition " + (yearly === isYearly ? "bg-[#FAFAFA] font-medium text-[#0A0A0A]" : "text-[#A1A1A1] hover:text-[#FAFAFA]")}>
                {label}{isYearly && <span className="ml-[8px] text-[12px] text-[#FE6E00]">3 months free</span>}
              </button>
            );
          })}
        </div>
        <div className="mt-[36px] grid gap-[20px] lg:grid-cols-2">
          <article className="rounded-[16px] border border-[#262626] bg-[#111111] p-[32px]">
            <h3 className="text-[22px] font-semibold" style={{ fontFamily: "Poppins, Helvetica, Arial, sans-serif" }}>Free</h3>
            <p className="mt-[14px] text-[44px] font-semibold leading-none">$0 <span className="text-[15px] font-normal text-[#A1A1A1]">forever</span></p>
            <p className="mt-[10px] text-[15px] text-[#A1A1A1]">Everything you need to design.</p>
            <ul className="mt-[26px] space-y-[13px]">
              {FREE.map((f) => <li key={f} className="flex gap-[10px] text-[15px] text-[#E5E5E5]"><Check size={17} className="mt-[2px] shrink-0 text-[#A1A1A1]" />{f}</li>)}
            </ul>
            <a href="#" className="mt-[32px] block rounded-[8px] border border-[#262626] py-[13px] text-center text-[15px] font-medium transition hover:border-[#FAFAFA]">Open studio</a>
          </article>
          <article className="relative overflow-hidden rounded-[16px] border border-[#FAFAFA] bg-[#FAFAFA] p-[32px] text-[#0A0A0A]">
            <span className="absolute right-[24px] top-[24px] rounded-full bg-[#FE6E00] px-[12px] py-[5px] text-[12px] font-semibold text-white">Popular</span>
            <h3 className="text-[22px] font-semibold" style={{ fontFamily: "Poppins, Helvetica, Arial, sans-serif" }}>Pryzm Pro</h3>
            <p className="mt-[14px] text-[44px] font-semibold leading-none">{yearly ? "$9" : proMonthly} <span className="text-[15px] font-normal text-[#525252]">per month{yearly ? ", billed yearly" : ""}</span></p>
            <p className="mt-[10px] text-[15px] text-[#525252]">Everything unlocked. Cancel anytime.</p>
            <ul className="mt-[26px] space-y-[13px]">
              {PRO.map((f) => <li key={f} className="flex gap-[10px] text-[15px]"><Check size={17} className="mt-[2px] shrink-0 text-[#FE6E00]" />{f}</li>)}
            </ul>
            <a href="#" className="mt-[32px] block rounded-[8px] bg-[#0A0A0A] py-[13px] text-center text-[15px] font-medium text-[#FAFAFA] transition hover:bg-[#262626]">Get Pryzm Pro</a>
            <p className="mt-[14px] text-center text-[13px] text-[#A1A1A1]">Secure payments via Polar</p>
          </article>
        </div>
      </div>
    </section>
  );
}
