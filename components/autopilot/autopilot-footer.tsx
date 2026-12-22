// Footer — clean-room rebuild of the Autopilot launch footer; placeholder copy and links.
import { ArrowRight } from "lucide-react";

export interface AutopilotFooterProps {
  ctaHeadline?: string;
  ctaLabel?: string;
  wordmark?: string;
  columns?: { title: string; links: string[] }[];
  legalLine?: string;
  disclaimer?: string;
}

const FONT = "'FK Grotesk', Inter, Helvetica, Arial, sans-serif";

export default function AutopilotFooter({
  ctaHeadline = "Access the world's capital with a tap.",
  ctaLabel = "Launch your fund",
  wordmark = "Autopilot",
  columns = [
    { title: "Company", links: ["FAQ", "Monetization", "Hall of Fame", "News"] },
    { title: "Get in touch", links: ["X / Twitter", "Contact", "Careers"] },
    { title: "Legal", links: ["Privacy", "Terms", "Disclaimer"] },
  ],
  legalLine = "© 2026 Autopilot. All rights reserved.",
  disclaimer = "Placeholder disclaimer: investing involves risk, including possible loss of principal. Visuals are illustrative only and past performance does not guarantee future results.",
}: AutopilotFooterProps) {
  return (
    <footer style={{ fontFamily: FONT }} className="relative overflow-hidden bg-[#0D0D0D] px-4 pb-8 pt-16 text-[#F1F2F3] md:px-10 md:pt-28">
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(50% 40% at 50% 0%, rgba(60,190,105,0.10) 0%, transparent 70%)" }} />
      <div className="relative text-center">
        <h2 className="mx-auto max-w-[820px] text-[40px] font-medium leading-[1.0] tracking-tight md:text-[68px]">{ctaHeadline}</h2>
        <a href="#" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#F1F2F3] px-7 py-3.5 text-[14px] font-medium text-[#0D0D0D] transition hover:bg-white">
          {ctaLabel} <ArrowRight className="h-4 w-4" />
        </a>
      </div>

      <div className="relative mt-16 grid gap-10 border-t border-[#222222] pt-10 md:mt-24 md:grid-cols-[minmax(0,5fr)_repeat(3,minmax(0,2fr))]">
        <div>
          <span className="flex items-center gap-2.5">
            <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full border border-[#222222] bg-[#141414]">
              <span className="h-3.5 w-3.5 rounded-full border-2 border-[#F1F2F3] border-t-transparent" />
            </span>
            <span className="text-[20px] font-medium tracking-tight">{wordmark}</span>
          </span>
          <p className="mt-4 max-w-[300px] text-[13px] leading-relaxed text-[#DCDDE0]">Instant access to the world's capital. Become a Pilot and launch your first fund in minutes.</p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#DCDDE0]">{col.title}</p>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-[15px] font-medium tracking-tight transition hover:text-[#3CBE69]">{link}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <p aria-hidden className="relative mt-14 select-none text-center text-[16vw] font-medium leading-[0.82] tracking-tight text-[#151515] md:text-[170px]">
        {wordmark}
      </p>

      <div className="relative mt-6 flex flex-col gap-3 border-t border-[#222222] pt-5 text-[12px] leading-relaxed text-[#DCDDE0] md:flex-row md:items-start md:justify-between">
        <p className="shrink-0">{legalLine}</p>
        <p className="max-w-[720px] md:text-right">{disclaimer}</p>
      </div>
    </footer>
  );
}
