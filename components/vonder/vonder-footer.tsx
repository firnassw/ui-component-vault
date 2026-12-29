import { useState } from "react";
import { ArrowRight, ArrowUp, Check } from "lucide-react";

interface VonderFooterProps { brand?: string; headline?: string; copyright?: string; }

const COLS: [string, string[]][] = [
  ["Product", ["Eyeglasses", "Sunglasses", "Prescription", "Accessories"]],
  ["Company", ["About", "Technology", "Careers", "Press"]],
  ["Support", ["Retailer", "Warranty", "Returns", "Contact"]],
  ["Legal", ["Privacy", "Terms", "Your data", "Cookies"]],
];

export default function VonderFooter({ brand = "VONDER", headline = "Get updates", copyright = "© 2026 VONDER. All rights reserved." }: VonderFooterProps) {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);
  return (
    <footer style={{ fontFamily: "'Zalando Sans',Helvetica,Arial,sans-serif" }} className="overflow-hidden bg-[#0F0F0F] px-4 pt-20 text-[#EFEEE9] md:px-6 md:pt-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#EFEEE9]/50">Newsletter</p>
            <h2 style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="mt-5 text-[clamp(40px,5vw,72px)] leading-[0.98]">
              {headline} <em className="italic text-[#EFEEE9]/60">first.</em>
            </h2>
            <p className="mt-5 max-w-[400px] text-[16px] leading-[1.65] text-[#EFEEE9]/65">Preorder windows, new frames and nothing else. One email a month, worth opening.</p>
            {joined ? (
              <p className="mt-9 flex items-center gap-3 rounded-full border border-[#0034DE] px-6 py-4 text-[15px]">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#0034DE]"><Check size={15} /></span>
                You are on the list{email ? ` — ${email}` : ""}.
              </p>
            ) : (
              <form className="mt-9 flex max-w-[480px] items-center gap-3 border-b border-[#EFEEE9]/50 pb-3"
                onSubmit={(e) => { e.preventDefault(); if (email.includes("@")) setJoined(true); }}>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address"
                  className="w-full bg-transparent text-[17px] outline-none placeholder:text-[#EFEEE9]/40" />
                <button className="flex shrink-0 items-center gap-2 rounded-full bg-[#EFEEE9] px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F0F0F] transition hover:bg-[#0034DE] hover:text-[#EFEEE9]">
                  Join <ArrowRight size={14} />
                </button>
              </form>
            )}
          </div>
          <nav className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-7 lg:pl-16">
            {COLS.map(([h, links]) => (
              <div key={h}>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#EFEEE9]/45">{h}</p>
                <ul className="mt-5 space-y-3.5">
                  {links.map((l) => <li key={l}><a href="#" className="text-[16px] text-[#EFEEE9]/80 transition hover:text-[#EFEEE9] hover:underline hover:underline-offset-4">{l}</a></li>)}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-[#EFEEE9]/15 pt-6 text-[13px] text-[#EFEEE9]/50">
          <span>{copyright}</span>
          <span className="hidden md:block">Your frame. Your lenses. Your data.</span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-2 uppercase tracking-[0.14em] hover:text-[#EFEEE9]">Back to top <ArrowUp size={15} /></button>
        </div>
        <p aria-hidden style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="mt-6 translate-y-[12%] select-none whitespace-nowrap text-center text-[clamp(96px,20vw,310px)] leading-[0.8] tracking-[-0.01em] text-[#EFEEE9]">{brand}</p>
      </div>
    </footer>
  );
}
