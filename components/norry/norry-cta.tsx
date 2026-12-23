// Norry CTA — clean-room rebuild; red closing band with appointment call.
import { useState } from "react";
import { ArrowUpRight, CalendarCheck, Check } from "lucide-react";

export type NorryCtaProps = {
  heading?: string;
  ctaLabel?: string;
  note?: string;
};

const FONT = "'Overused Grotesk', Arial, Helvetica, sans-serif";
const SERIF = "'Instrument Serif', Georgia, serif";

export default function NorryCta({
  heading = "Il est temps d'aligner votre marque sur votre croissance",
  ctaLabel = "Prendre RDV",
  note = "Un appel rapide pour voir si on est faits pour travailler ensemble et comment on peut vous aider.",
}: NorryCtaProps) {
  const [booked, setBooked] = useState(false);

  return (
    <section style={{ fontFamily: FONT }} className="bg-[#FFF1E9] px-3 py-3 text-[#210000] sm:px-5 sm:py-5">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] px-6 py-16 text-center text-[#FFF1E9] sm:px-10 lg:py-24"
        style={{ background: "linear-gradient(150deg,#D6022D 0%,#570000 78%)" }}>
        <div aria-hidden className="absolute -left-20 -top-20 h-80 w-80 rounded-full border-[32px] border-[#FFF1E9]/20" />
        <div aria-hidden className="absolute -bottom-28 -right-16 h-96 w-96 rounded-full border-[36px] border-[#210000]/25" />
        <p aria-hidden style={{ fontFamily: SERIF }} className="absolute left-6 top-6 hidden -rotate-6 text-[30px] italic text-[#E9C9BC] lg:block">think · build · run</p>
        <p aria-hidden style={{ fontFamily: SERIF }} className="absolute bottom-6 right-8 hidden rotate-3 text-[30px] italic text-[#E9C9BC] lg:block">à très vite</p>

        <div className="relative mx-auto max-w-[920px]">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#210000]/35 px-4 py-2 text-[13px] font-bold uppercase tracking-[0.14em] text-[#FFF1E9]">
            <CalendarCheck className="h-4 w-4 text-[#E9C9BC]" /> Premium Partner Webflow
          </p>
          <h2 className="mt-7 text-[clamp(40px,6.4vw,88px)] font-bold leading-[1.0] tracking-[-0.03em]">
            Il est temps d'aligner votre{" "}
            <span style={{ fontFamily: SERIF }} className="font-normal italic tracking-normal text-[#E9C9BC]">marque</span>{" "}
            sur votre{" "}
            <span style={{ fontFamily: SERIF }} className="font-normal italic tracking-normal">croissance</span>
          </h2>
          <span className="sr-only">{heading}</span>
          <p className="mx-auto mt-6 max-w-[560px] text-[19px] leading-[1.55] text-[#FFF1E9]">{note}</p>

          <button onClick={() => setBooked(!booked)}
            className={`group mt-10 inline-flex items-center gap-2.5 rounded-full px-9 py-[18px] text-[18px] font-bold transition ${booked ? "bg-[#210000] text-[#FFF1E9]" : "bg-[#FFF1E9] text-[#570000] hover:bg-[#FFFFFF]"}`}>
            {booked ? <><Check className="h-5 w-5 text-[#E9C9BC]" strokeWidth={3} /> Demande envoyée, à très vite</>
              : <>{ctaLabel}<ArrowUpRight className="h-5 w-5 text-[#D6022D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></>}
          </button>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[14px] font-semibold uppercase tracking-[0.1em] text-[#E9C9BC]">
            <span>+150 projets depuis 2022</span>
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#FFF1E9]" />
            <span>4 mentions Awwwards</span>
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#FFF1E9]" />
            <span>Paris · Châtellerault</span>
          </div>
        </div>
      </div>
    </section>
  );
}
