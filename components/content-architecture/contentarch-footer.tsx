// Footer — rebuild bersih (clean room) dari section The Content Architecture; teks placeholder, tanpa aset asli.
// Perkiraan: logo mark diganti div garis diagonal, tautan dan teks adalah placeholder generik.

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export type ContentArchFooterProps = { newsletterTitle?: string; placeholder?: string; buttonLabel?: string; resources?: string[]; legal?: string[]; copyright?: string; credit?: string };

export default function ContentArchFooter({ newsletterTitle = "Notes on content systems, monthly", placeholder = "YOUR EMAIL", buttonLabel = "SUBSCRIBE", resources = ["Documentation", "Changelog", "Showcase", "Blog"], legal = ["Privacy", "Terms", "License", "Refunds"], copyright = "© 2026 PLACEHOLDER STUDIO", credit = "BUILT WITH THE KIT" }: ContentArchFooterProps) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <footer className="font-tca border-t border-dotted border-[#8A8578] bg-[#F1EEE4] px-6 pb-10 pt-16 text-[#1B1B1B] md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <span className="relative block h-8 w-8" aria-hidden="true">
              <span className="absolute left-0 top-1/2 h-px w-9 -translate-y-1/2 rotate-[-35deg] bg-[#1B1B1B]" />
              <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-[#FF7A00]" />
            </span>
            <p className="mt-6 max-w-sm text-2xl font-semibold leading-snug tracking-tight">{newsletterTitle}</p>
            {sent ? (
              <p className="mt-6 inline-flex items-center gap-2 rounded-md border border-dotted border-[#8A8578] bg-[#FFFFFF] px-4 py-3 font-mono text-[11px] uppercase tracking-widest"><Check className="h-4 w-4 text-[#FF7A00]" /> Subscribed</p>
            ) : (
              <form className="mt-6 flex max-w-md overflow-hidden rounded-md border border-dotted border-[#8A8578] bg-[#FFFFFF]" onSubmit={(e) => { e.preventDefault(); if (email.trim()) setSent(true); }}>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={placeholder} className="min-w-0 flex-1 bg-transparent px-4 py-3.5 font-mono text-[11px] uppercase tracking-widest outline-none placeholder:text-[#8A8578]" />
                <button type="submit" className="inline-flex shrink-0 items-center gap-2 bg-[#1B1B1B] px-5 font-mono text-[11px] uppercase tracking-widest text-[#F1EEE4] hover:bg-[#FF7A00] hover:text-[#FFFFFF]">{buttonLabel} <ArrowRight className="h-3.5 w-3.5" /></button>
              </form>
            )}
          </div>
          <nav>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#8A8578]">Resources</p>
            <ul className="mt-5 space-y-3 font-mono text-[12px] uppercase tracking-widest">
              {resources.map((l) => (<li key={l}><a href="#" className="hover:text-[#FF7A00]">{l}</a></li>))}
            </ul>
          </nav>
          <nav>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#8A8578]">Legal</p>
            <ul className="mt-5 space-y-3 font-mono text-[12px] uppercase tracking-widest">
              {legal.map((l) => (<li key={l}><a href="#" className="hover:text-[#FF7A00]">{l}</a></li>))}
            </ul>
          </nav>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-dotted border-[#8A8578] pt-6 font-mono text-[10px] uppercase tracking-widest text-[#8A8578]">
          <p>{copyright}</p>
          <p>{credit}</p>
        </div>
      </div>
    </footer>
  );
}
