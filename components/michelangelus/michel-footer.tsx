import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export interface MichelFooterProps { brand?: string; credit?: string; year?: string; }

export default function MichelFooter({ brand = "Michelangelus", credit = "Designed by Studiogusto for Fabbrica di San Pietro in Vaticano. Some images courtesy of Fabbrica di San Pietro in Vaticano.", year = "2026" }: MichelFooterProps) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const cols: Record<string, string[]> = {
    Typeface: ["Foundation", "Research", "Glyphset", "Download"],
    Studio: ["Studiogusto", "Fabbrica di San Pietro", "Microsoft"],
    Legal: ["Terms & Conditions", "Cookie & Technical Data Notice"],
  };
  return (
    <footer className="w-full bg-[#171717] text-[#EDEDE9]" style={{ fontFamily: "Michelangelus, Georgia, 'Times New Roman', serif" }}>
      <div className="mx-auto max-w-[1440px] px-[16px] pb-[36px] pt-[72px] md:px-[40px]">
        <div className="grid gap-[48px] lg:grid-cols-[1.3fr_2fr]">
          <div>
            <p className="text-[30px]"><span className="font-bold text-[#FF9CEF]">{brand}</span> <span className="italic text-white/60">- New Typeface</span></p>
            <p className="mt-[18px] max-w-[420px] text-[16px] italic leading-[1.6] text-white/65">{credit}</p>
            <form className="mt-[30px] flex max-w-[440px] overflow-hidden rounded-full border border-white/25" onSubmit={(e) => { e.preventDefault(); if (email.trim()) setSent(true); }}>
              <label className="sr-only" htmlFor="michel-email">Email address</label>
              <input id="michel-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email for type news" className="min-w-0 flex-1 bg-transparent px-[20px] py-[13px] text-[15px] outline-none placeholder:text-white/40" />
              <button type="submit" className="shrink-0 bg-[#FF9CEF] px-[22px] text-[15px] text-[#171717] transition hover:bg-[#B2FFD0]">{sent ? "Subscribed" : "Subscribe"}</button>
            </form>
          </div>
          <nav className="grid grid-cols-2 gap-[32px] sm:grid-cols-3" aria-label="Footer">
            {Object.entries(cols).map(([title, links]) => (
              <div key={title}>
                <h3 className="text-[12px] uppercase tracking-[0.22em] text-[#FF9CEF]">{title}</h3>
                <ul className="mt-[16px] space-y-[12px]">
                  {links.map((l) => (
                    <li key={l}><a href="#" className="group inline-flex items-center gap-[4px] text-[17px] text-white/85 transition hover:text-[#FDD9FF]">{l}<ArrowUpRight size={14} className="opacity-0 transition group-hover:opacity-100" /></a></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p aria-hidden className="mt-[64px] select-none overflow-hidden whitespace-nowrap text-[clamp(64px,11vw,168px)] font-bold leading-[0.9] text-white/10">{brand}</p>
        <div className="mt-[28px] flex flex-wrap justify-between gap-[12px] border-t border-white/15 pt-[22px] text-[13px] italic text-white/50">
          <span>© {year} Studiogusto</span><span>The master's soul, set in type</span><span className="text-[#5B74EB]">Aa Rg &amp;</span>
        </div>
      </div>
    </footer>
  );
}
