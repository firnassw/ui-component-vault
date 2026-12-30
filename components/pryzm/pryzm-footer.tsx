import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export interface PryzmFooterProps { brand?: string; tagline?: string; year?: string; }

export default function PryzmFooter({ brand = "Pryzm", tagline = "Built for design work, personal or commercial. Original backgrounds and animated loops, made in your browser.", year = "2026" }: PryzmFooterProps) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const cols: Record<string, string[]> = {
    Product: ["Inspiration", "Lab", "Pricing", "Open studio"],
    Studio: ["Flow", "Remix", "Embed", "Share a look"],
    Company: ["Sign in", "Get Pryzm Pro", "FAQ"],
  };
  return (
    <footer className="w-full bg-[#0A0A0A] text-[#FAFAFA]" style={{ fontFamily: "Inter, Helvetica, Arial, sans-serif" }}>
      <div className="mx-auto max-w-[1440px] px-[16px] pb-[36px] pt-[72px] md:px-[40px]">
        <div className="grid gap-[48px] lg:grid-cols-[1.3fr_2fr]">
          <div>
            <p className="text-[38px] leading-none" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>{brand}</p>
            <p className="mt-[18px] max-w-[400px] text-[15px] leading-[1.65] text-[#A1A1A1]">{tagline}</p>
            <form className="mt-[28px] flex max-w-[420px] gap-[8px]" onSubmit={(e) => { e.preventDefault(); if (email.trim()) setSent(true); }}>
              <label className="sr-only" htmlFor="pryzm-footer-email">Email address</label>
              <input id="pryzm-footer-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="New features & gallery drops"
                className="min-w-0 flex-1 rounded-[8px] border border-[#262626] bg-[#111111] px-[16px] py-[12px] text-[14px] outline-none placeholder:text-[#A1A1A1] focus:border-[#FAFAFA]" />
              <button type="submit" className="shrink-0 rounded-[8px] bg-[#FAFAFA] px-[18px] text-[14px] font-medium text-[#0A0A0A]">{sent ? "Done" : "Join"}</button>
            </form>
          </div>
          <nav className="grid grid-cols-2 gap-[32px] sm:grid-cols-3" aria-label="Footer">
            {Object.entries(cols).map(([title, links]) => (
              <div key={title}>
                <h3 className="text-[12px] uppercase tracking-[0.2em] text-[#A1A1A1]" style={{ fontFamily: "'Geist Mono', ui-monospace, monospace" }}>{title}</h3>
                <ul className="mt-[16px] space-y-[12px]">
                  {links.map((l) => (
                    <li key={l}><a href="#" className="group inline-flex items-center gap-[4px] text-[15px] text-[#E5E5E5] transition hover:text-white">{l}<ArrowUpRight size={13} className="opacity-0 transition group-hover:opacity-100" /></a></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div aria-hidden className="mt-[56px] h-[10px] rounded-full" style={{ background: "linear-gradient(90deg,#00A5EF,#7a3aff,#e83a9a,#FE6E00)" }} />
        <div className="mt-[24px] flex flex-wrap justify-between gap-[12px] text-[13px] text-[#A1A1A1]">
          <span>© {year} {brand}</span><span>Backgrounds nobody else has</span>
          <span style={{ fontFamily: "'Geist Mono', ui-monospace, monospace" }}>gradient · glass · grain</span>
        </div>
      </div>
    </footer>
  );
}
