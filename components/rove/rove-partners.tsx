// Rove Partners — clean-room rebuild; partner logos and testimonial switcher.
import { useState } from "react";
import { Quote } from "lucide-react";
export type RovePartnersProps = { heading?: string };
const DISPLAY = "'RoveOrbitGallant', 'Arial Black', Arial, sans-serif";
const SANS = "Inter, Arial, Helvetica, sans-serif";
const MONO = "'Fragment Mono', ui-monospace, monospace";
const LOGOS = ["Spotify", "Google", "Android", "Samsung", "NOBULL", "Freeform", "Converse", "Toyota", "DoorDash", "Complex", "GoNoodle", "Flora"];
const QUOTES = [
  { text: "From the first spark of an idea all the way through final delivery, they nail the brief and find inventive ways to bring your brand to life.", who: "Partner team — entertainment" },
  { text: "Always willing to lend a helping hand and know the right questions to ask. A great partner to have.", who: "Partner team — healthcare" },
];
export default function RovePartners({ heading = "We rove with" }: RovePartnersProps) {
  const [quote, setQuote] = useState(0);
  return (
    <section className="bg-[#6B00FF] text-[#FDFAE9]" style={{ fontFamily: SANS }}>
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <p style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.35em] text-[#FFABFC]">Partners · Partners · Partners</p>
        <h2 style={{ fontFamily: DISPLAY }} className="mt-6 text-[clamp(44px,7vw,96px)] font-black uppercase leading-[0.95]">{heading}<span className="text-[#FFC308]">.</span></h2>
        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[28px] bg-[#FDFAE9]/20 sm:grid-cols-3 lg:grid-cols-4">
          {LOGOS.map(l => <div key={l} className="grid h-24 place-items-center bg-[#6B00FF] px-4 text-center text-[19px] font-bold transition hover:bg-[#1F004B]">{l}</div>)}
        </div>
        <figure className="mt-12 rounded-[28px] bg-[#1F004B] p-8 sm:p-12">
          <Quote className="h-9 w-9 text-[#FFC308]" fill="currentColor" />
          <blockquote className="mt-6 max-w-[900px] text-[clamp(24px,3.4vw,40px)] font-semibold leading-[1.3]">“{QUOTES[quote].text}”</blockquote>
          <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-5">
            <span style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.25em] text-[#53E6D3]">{QUOTES[quote].who}</span>
            <span className="flex gap-2">{QUOTES.map((_, i) => <button key={i} aria-label={"Quote " + (i + 1)} onClick={() => setQuote(i)} className={"h-3 rounded-full transition-all " + (quote === i ? "w-10 bg-[#FFC308]" : "w-3 bg-[#FDFAE9]/35 hover:bg-[#FFABFC]")} />)}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
