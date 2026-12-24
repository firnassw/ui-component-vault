// Rove Footer — clean-room rebuild; deep-violet footer with newsletter pill.
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
export type RoveFooterProps = { brand?: string; note?: string };
const DISPLAY = "'RoveOrbitGallant', 'Arial Black', Arial, sans-serif";
const SANS = "Inter, Arial, Helvetica, sans-serif";
const MONO = "'Fragment Mono', ui-monospace, monospace";
const NAV = ["Home", "Work", "Studio", "Sandbox", "Contact"];
const SOCIAL = ["Instagram", "LinkedIn", "Behance", "Vimeo"];
export default function RoveFooter({ brand = "ROVE", note = "Stay in the loop. Fresh work, studio news, and things worth sharing." }: RoveFooterProps) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <footer className="bg-[#1F004B] text-[#FDFAE9]" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-16 sm:px-8 lg:px-12 lg:pt-20">
        <div className="grid gap-12 border-b border-[#FDFAE9]/15 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p style={{ fontFamily: DISPLAY }} className="text-[clamp(56px,8vw,104px)] font-black italic leading-none">{brand}<span className="text-[#FFC308]">.</span></p>
            <p className="mt-5 max-w-[360px] text-[16px] leading-[1.6] text-[#FDFAE9]/70">Creative studio for design, animation & live action.</p>
          </div>
          <nav className="lg:col-span-2">
            <p style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.3em] text-[#FFABFC]">Menu</p>
            <ul className="mt-6 grid gap-3">{NAV.map(l => <li key={l}><a href="#" className="text-[17px] font-semibold hover:text-[#FFC308]">{l}</a></li>)}</ul>
          </nav>
          <nav className="lg:col-span-2">
            <p style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.3em] text-[#53E6D3]">Social</p>
            <ul className="mt-6 grid gap-3">{SOCIAL.map(l => <li key={l}><a href="#" className="text-[17px] font-semibold hover:text-[#FFABFC]">{l}</a></li>)}</ul>
          </nav>
          <div className="lg:col-span-3">
            <p style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.3em] text-[#FFC308]">Newsletter</p>
            <p className="mt-6 text-[15px] leading-[1.6] text-[#FDFAE9]/70">{note}</p>
            <form className="mt-5 flex overflow-hidden rounded-full bg-[#FDFAE9] p-1.5" onSubmit={e => { e.preventDefault(); if (email.trim()) setSent(true); }}>
              <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address" className="min-w-0 flex-1 bg-transparent px-4 text-[15px] text-[#1F004B] outline-none placeholder:text-[#1F004B]/45" />
              <button aria-label="Subscribe" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#6B00FF] text-[#FDFAE9] transition hover:bg-[#0099FF]">{sent ? <Check className="h-5 w-5 text-[#53E6D3]" /> : <ArrowRight className="h-5 w-5" />}</button>
            </form>
            {sent && <p className="mt-3 text-[13px] text-[#53E6D3]">You are in. Welcome aboard.</p>}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 text-[13px] text-[#FDFAE9]/50">
          <p>© 2026 {brand} studio — placeholder rebuild</p>
          <p className="flex gap-5"><a href="#" className="hover:text-[#FFC308]">Privacy Policy</a><a href="#" className="hover:text-[#FFC308]">Terms of Services</a></p>
        </div>
      </div>
    </footer>
  );
}
