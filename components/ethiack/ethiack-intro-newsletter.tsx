// Intro newsletter — rebuild bersih (clean room) dari section Ethiack; teks placeholder, tanpa aset asli.
// Perkiraan: pola pixel/scanline dan ilustrasi diganti CSS/div, bukan gambar situs asli.

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export type EthiackIntroNewsletterProps = { text?: string; label?: string; placeholder?: string; buttonLabel?: string };

export default function EthiackIntroNewsletter({ text = "Placeholder statement about why continuous, autonomous security testing beats a once-a-year audit.", label = "Get security notes", placeholder = "you@company.com", buttonLabel = "Subscribe" }: EthiackIntroNewsletterProps) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <section className="font-ethiack bg-[#CFF7D8] px-6 py-20 text-[#041613] md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
        <div>
          <p className="font-ethiack-pixel mb-5 text-sm uppercase tracking-widest text-[#041613]/50">{"// the idea"}</p>
          <p className="text-3xl font-medium leading-tight md:text-4xl">{text}</p>
        </div>
        <div>
          <label htmlFor="ethiack-email" className="mb-3 block font-mono text-xs uppercase tracking-[0.25em]">{label}</label>
          {sent ? (
            <p className="flex items-center gap-2 rounded-full bg-[#041613] px-6 py-4 font-medium text-[#63F28A]"><Check className="h-5 w-5" /> You are on the list.</p>
          ) : (
            <form className="flex flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); if (email.trim()) setSent(true); }}>
              <input id="ethiack-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={placeholder} className="w-full flex-1 rounded-full border border-[#041613]/20 bg-[#FFFFFF] px-6 py-4 outline-none placeholder:text-[#041613]/40 focus:border-[#041613]" />
              <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#041613] px-7 py-4 font-semibold text-[#FFFFFF] hover:opacity-90">{buttonLabel}<ArrowRight className="h-4 w-4 text-[#63F28A]" /></button>
            </form>
          )}
          <p className="mt-3 font-mono text-[11px] text-[#041613]/50">one email a month · no spam</p>
        </div>
      </div>
    </section>
  );
}
