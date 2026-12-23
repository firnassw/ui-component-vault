// Loopsii Footer — clean-room rebuild of the closing CTA, "Shipped weekly" strip and footer.

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, RefreshCcw } from "lucide-react";

export type LoopsiiFooterProps = {
  ctaHeading?: string;
  ctaLabel?: string;
  freelancers?: number;
  brand?: string;
};

const FONT = "Saans, Inter, Helvetica, Arial, sans-serif";
const MONO = "'Geist Mono', ui-monospace, SFMono-Regular, monospace";
const HAND = "Caveat, cursive";

const COLUMNS: { title: string; links: string[] }[] = [
  { title: "Product", links: ["Why Loopsii", "Features", "Pricing", "Roadmap"] },
  { title: "Company", links: ["About", "Changelog", "Support", "Contact"] },
  { title: "Social", links: ["LinkedIn", "X", "Instagram"] },
];

export default function LoopsiiFooter({
  ctaHeading = "Ready for an easier way to work?",
  ctaLabel = "Sign up for free",
  freelancers = 319,
  brand = "Loopsii",
}: LoopsiiFooterProps) {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  return (
    <footer style={{ fontFamily: FONT }} className="overflow-hidden rounded-[28px] bg-[#1C1C1A] text-[#F6F6F4]">
      {/* CTA */}
      <div className="relative overflow-hidden px-6 pb-14 pt-16 text-center sm:px-10 sm:pt-20">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C4F041]/20" />
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F6F6F4]/10" />

        <div className="relative">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-[17px] bg-[#C4F041] text-[#1C1C1A]">
            <RefreshCcw className="h-7 w-7" strokeWidth={2.6} />
          </span>
          <h2 className="mx-auto mt-8 max-w-[680px] text-[clamp(38px,6.5vw,72px)] font-semibold leading-[1.0] tracking-[-0.035em]">
            {ctaHeading}
          </h2>
          <p className="mx-auto mt-5 max-w-[480px] text-[17px] leading-relaxed text-[#9E9E96]">
            One account, all your clients, one simple workflow. Set it up once — then go back to doing the work.
          </p>

          {joined ? (
            <p className="mx-auto mt-9 inline-flex items-center gap-2.5 rounded-full bg-[#0F6E57] px-6 py-4 text-[16px] font-semibold text-[#FFFFFF]">
              <Check className="h-5 w-5" strokeWidth={3} /> You're in — check your inbox to start your loop.
            </p>
          ) : (
            <form
              className="mx-auto mt-9 flex max-w-[520px] flex-col gap-2.5 sm:flex-row sm:rounded-full sm:border sm:border-[#F6F6F4]/20 sm:bg-[#F6F6F4]/5 sm:p-1.5"
              onSubmit={(e) => { e.preventDefault(); if (email.trim()) setJoined(true); }}
            >
              <label className="sr-only" htmlFor="loopsii-footer-email">Email address</label>
              <input
                id="loopsii-footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@studio.com"
                className="min-w-0 flex-1 rounded-full border border-[#F6F6F4]/20 bg-[#F6F6F4]/5 px-5 py-3.5 text-[15px] text-[#F6F6F4] outline-none placeholder:text-[#73736E] focus:border-[#C4F041] sm:border-0 sm:bg-transparent"
              />
              <button type="submit" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#C4F041] px-6 py-3.5 text-[15px] font-semibold text-[#1C1C1A] transition hover:bg-[#E2F298]">
                {ctaLabel} <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
              </button>
            </form>
          )}

          <div className="mt-9 flex items-center justify-center gap-3.5">
            <span className="flex -space-x-2.5" aria-hidden>
              {["#C4F041", "#F6D0C7", "#D0E5F2", "#E2F298"].map((bg) => (
                <span key={bg} className="h-9 w-9 rounded-full border-2 border-[#1C1C1A]" style={{ background: bg }} />
              ))}
            </span>
            <p className="text-left text-[14px] leading-tight text-[#9E9E96]">
              <strong className="block text-[16px] font-semibold text-[#F6F6F4]">{freelancers} freelancers</strong>
              already using {brand}
            </p>
          </div>
        </div>
      </div>

      {/* shipped weekly strip */}
      <div className="border-y border-[#F6F6F4]/12 bg-[#C4F041] px-6 py-5 text-[#1C1C1A] sm:px-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[clamp(22px,3.5vw,34px)] font-semibold leading-none tracking-[-0.02em]">
            Shipped weekly, <span style={{ fontFamily: HAND }} className="text-[1.15em] text-[#0F6E57]">shaped by you</span>
          </p>
          <p style={{ fontFamily: MONO }} className="text-[11px] font-medium uppercase tracking-[0.16em]">
            New loop every week · changelog in public
          </p>
        </div>
      </div>

      {/* links */}
      <div className="grid gap-10 px-6 py-12 sm:px-10 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-[11px] bg-[#C4F041] text-[#1C1C1A]">
              <RefreshCcw className="h-5 w-5" strokeWidth={2.6} />
            </span>
            <span className="text-[19px] font-semibold tracking-[-0.02em]">{brand}</span>
          </div>
          <p className="mt-4 max-w-[300px] text-[15px] leading-relaxed text-[#9E9E96]">
            The all-in-one app for freelancers. Clients, calls, tasks and hours — connected.
          </p>
          <p style={{ fontFamily: HAND }} className="mt-4 -rotate-2 text-[24px] text-[#C4F041]">start your loop here</p>
        </div>

        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 style={{ fontFamily: MONO }} className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#73736E]">
              {col.title}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="group inline-flex items-center gap-1 text-[15px] font-medium text-[#E8E8E3] transition hover:text-[#C4F041]"
                  >
                    {link}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* legal */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F6F6F4]/12 px-6 py-6 text-[13px] text-[#73736E] sm:px-10">
        <p>© {brand} 2026</p>
        <p style={{ fontFamily: MONO }} className="hidden text-[11px] uppercase tracking-[0.14em] md:block">
          One account · all your clients · one workflow
        </p>
        <ul className="flex gap-6">
          <li><a href="#" onClick={(e) => e.preventDefault()} className="transition hover:text-[#F6F6F4]">Privacy Policy</a></li>
          <li><a href="#" onClick={(e) => e.preventDefault()} className="transition hover:text-[#F6F6F4]">Terms &amp; Conditions</a></li>
        </ul>
      </div>
    </footer>
  );
}
