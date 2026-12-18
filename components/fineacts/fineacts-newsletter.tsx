// Fine Acts — Newsletter: rebuild bersih dari pengukuran layout, nilai adalah aproksimasi terukur, teks placeholder.
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export type FineActsNewsletterProps = { title?: string; label?: string; placeholder?: string; buttonLabel?: string };

export default function FineActsNewsletter({ title = "Good ideas,\nin your inbox,\nnow and then.", label = "Email address", placeholder = "you@example.com", buttonLabel = "Subscribe" }: FineActsNewsletterProps) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <section className="font-fineacts bg-[#A9DEF7] px-6 py-16 text-[#050505]">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_320px]">
        <h2 className="whitespace-pre-line text-5xl font-medium leading-[1.02] md:text-[88px]">{title}</h2>
        <div className="relative mx-auto h-64 w-64 bg-[#FFFF4F]" style={{ borderRadius: "58% 42% 55% 45% / 52% 58% 42% 48%" }}>
          <span className="absolute left-16 top-24 h-4 w-4 rounded-full bg-[#050505]" /><span className="absolute right-16 top-24 h-4 w-4 rounded-full bg-[#050505]" />
          <span className="absolute left-1/2 top-32 h-12 w-24 -translate-x-1/2 rounded-b-full border-b-8 border-[#050505]" />
        </div>
      </div>
      {sent ? <p className="mt-12 inline-flex items-center gap-2 text-lg font-medium"><Check size={20} /> Thanks, you are on the list.</p> : (
        <form className="mt-12" onSubmit={(e) => { e.preventDefault(); if (email.trim()) setSent(true); }}>
          <label className="text-sm uppercase" htmlFor="fa-email">{label}</label>
          <div className="mt-3 flex items-center gap-4">
            <input id="fa-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={placeholder} className="w-[55%] border-b-2 border-[#050505] bg-transparent py-3 text-xl outline-none placeholder:text-[#050505]/50" />
            <button aria-label={buttonLabel} className="flex h-12 w-12 items-center justify-center rounded-full bg-[#050505] text-[#FFFFFF]"><ArrowRight size={20} /></button>
            <span className="text-sm uppercase">{buttonLabel}</span>
          </div>
        </form>
      )}
    </section>
  );
}
