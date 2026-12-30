import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export interface PryzmNewsletterProps { headline?: string; body?: string; placeholder?: string; }

export default function PryzmNewsletter({ headline = "Stay in the loop", body = "Hear when we ship a new effect or add a look worth stealing.", placeholder = "Email address" }: PryzmNewsletterProps) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <section className="w-full bg-[#0A0A0A] text-[#FAFAFA]" style={{ fontFamily: "Inter, Helvetica, Arial, sans-serif" }}>
      <div className="mx-auto max-w-[1440px] px-[16px] py-[80px] md:px-[40px] md:py-[110px]">
        <div className="overflow-hidden rounded-[16px] border border-[#262626]">
          <div aria-hidden className="h-[14px]" style={{ background: "linear-gradient(90deg,#00A5EF,#7a3aff,#e83a9a,#FE6E00)" }} />
          <div className="grid items-center gap-[36px] bg-[#111111] p-[32px] md:p-[48px] lg:grid-cols-2">
            <div>
              <h2 className="text-[clamp(32px,4vw,52px)] font-semibold leading-[1.06] tracking-[-0.02em]" style={{ fontFamily: "Poppins, Helvetica, Arial, sans-serif" }}>{headline}</h2>
              <p className="mt-[16px] max-w-[440px] text-[16px] leading-[1.65] text-[#A1A1A1]">{body}</p>
            </div>
            <div>
              <form className="flex flex-col gap-[10px] sm:flex-row" onSubmit={(e) => { e.preventDefault(); if (email.trim()) setSent(true); }}>
                <label className="sr-only" htmlFor="pryzm-email">{placeholder}</label>
                <input id="pryzm-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={placeholder}
                  className="min-w-0 flex-1 rounded-[8px] border border-[#262626] bg-[#0A0A0A] px-[18px] py-[14px] text-[15px] outline-none placeholder:text-[#A1A1A1] focus:border-[#FAFAFA]" />
                <button type="submit" className="flex shrink-0 items-center justify-center gap-[8px] rounded-[8px] bg-[#FAFAFA] px-[22px] py-[14px] text-[15px] font-medium text-[#0A0A0A] transition hover:bg-[#E5E5E5]">
                  {sent ? <><Check size={16} />Subscribed</> : <>Subscribe<ArrowRight size={16} /></>}
                </button>
              </form>
              <p className="mt-[14px] text-[13px] text-[#A1A1A1]">Occasional product emails. Unsubscribe in one click, anytime.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
