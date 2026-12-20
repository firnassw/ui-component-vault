// Contact — rebuild bersih (clean room) dari form kontak Koèsia; teks placeholder.
// Judul dialog kiri, form garis bawah kanan dengan field nama, ruolo, email, CAP, nazione.

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";

export type KoesiaContactProps = {
  headline?: string;
  body?: string;
  fields?: string[];
  submitLabel?: string;
  successTitle?: string;
};

export default function KoesiaContact({
  headline = "In Koèsia il progetto nasce dal dialogo.",
  body = "Ascoltiamo, interpretiamo e diamo forma alle esigenze di chi progetta e di chi vivrà gli spazi. Raccontaci la tua idea e parliamone insieme.",
  fields = ["Il tuo nome*", "Il tuo cognome*", "Il tuo ruolo*", "La tua email*", "CAP*", "Nazione*"],
  submitLabel = "Invia",
  successTitle = "Grazie!",
}: KoesiaContactProps) {
  const [sent, setSent] = useState(false);
  const [agreed, setAgreed] = useState(false);
  return (
    <section className="bg-[#FAF5EB] text-[#32322E]" style={{ fontFamily: "'Mundial', 'Saans', system-ui, sans-serif" }}>
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-2">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#725740]">Contatti</p>
          <h2 className="mt-8 text-4xl font-medium lowercase leading-[1.05] tracking-tight md:text-6xl">{headline}</h2>
          <p className="mt-8 max-w-[480px] text-lg leading-relaxed text-[#32322E]/80">{body}</p>
          <div aria-hidden className="mt-14 hidden gap-2 lg:flex">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="block h-28 w-9 rounded-full" style={{ background: ["#37231B", "#725740", "#B6AD9E"][i % 3], transform: `translateY(${i % 2 ? 14 : 0}px)` }} />
            ))}
          </div>
        </div>
        {sent ? (
          <div className="flex flex-col items-start justify-center rounded-[28px] bg-[#32322E] p-10 text-[#FAF5EB]">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[#B6AD9E] text-[#32322E]"><Check className="h-5 w-5" /></span>
            <h3 className="mt-6 text-4xl font-medium lowercase tracking-tight">{successTitle}</h3>
            <p className="mt-3 text-[#FAF5EB]/75">Il tuo messaggio è stato inviato con successo. Ti risponderemo presto.</p>
            <button onClick={() => setSent(false)} className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] underline underline-offset-4">Invia un altro messaggio</button>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); if (agreed) setSent(true); }} className="grid content-start gap-x-8 gap-y-7 sm:grid-cols-2">
            {fields.map((label) => (
              <label key={label} className="block">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#725740]">{label}</span>
                <input required type={label.toLowerCase().includes("email") ? "email" : "text"}
                  className="mt-2 w-full border-b border-[#B8B3AB] bg-transparent py-2.5 text-lg outline-none transition focus:border-[#32322E]" />
              </label>
            ))}
            <label className="block sm:col-span-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#725740]">Il tuo messaggio</span>
              <textarea rows={3} className="mt-2 w-full resize-none border-b border-[#B8B3AB] bg-transparent py-2.5 text-lg outline-none transition focus:border-[#32322E]" />
            </label>
            <label className="flex cursor-pointer items-center gap-3 text-sm text-[#32322E]/80 sm:col-span-2">
              <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="h-4 w-4 accent-[#32322E]" />
              Accetto la <span className="underline underline-offset-4">privacy policy</span>
            </label>
            <button type="submit" disabled={!agreed}
              className="inline-flex w-fit items-center gap-2 rounded-full bg-[#32322E] px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FAF5EB] transition enabled:hover:bg-[#725740] disabled:opacity-40">
              {submitLabel}<ArrowUpRight className="h-4 w-4" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
