// Norry Services — clean-room rebuild; interactive expertise rows with preview panel.
import { useState } from "react";
import { ArrowUpRight, Check, Compass, Globe, Fingerprint, TrendingUp } from "lucide-react";

export type NorryServicesProps = {
  heading?: string;
};

const FONT = "'Overused Grotesk', Arial, Helvetica, sans-serif";
const SERIF = "'Instrument Serif', Georgia, serif";
const SERVICES = [
  { icon: Compass, title: "Stratégie digitale", desc: "On cadre le cap : positionnement, messages, parcours. Avant de dessiner quoi que ce soit, on sait pourquoi.", tags: ["Positionnement", "Messages", "Parcours"], grad: "linear-gradient(140deg,#570000,#D6022D)" },
  { icon: Globe, title: "Refonte de site internet", desc: "Un site Webflow ou WordPress rapide, clair, qui convertit — livré en 1 mois et demi à 3 mois.", tags: ["Webflow", "WordPress", "Conversion"], grad: "linear-gradient(140deg,#D6022D,#E9C9BC)" },
  { icon: Fingerprint, title: "Identité de marque", desc: "Logo, territoire visuel, ton de voix : une image enfin au niveau de ce que votre entreprise est devenue.", tags: ["Logo", "Territoire visuel", "Ton de voix"], grad: "linear-gradient(140deg,#210000,#570000)" },
  { icon: TrendingUp, title: "Pilotage SEO et GEO", desc: "Visibilité dans Google et dans les réponses des IA, pilotée chaque mois, chiffres à l'appui.", tags: ["SEO", "GEO", "llms.txt"], grad: "linear-gradient(140deg,#E9C9BC,#570000)" },
];

export default function NorryServices({ heading = "Tout ce qu'il faut pour que votre marque et votre site suivent votre croissance" }: NorryServicesProps) {
  const [active, setActive] = useState(1);
  const current = SERVICES[active];

  return (
    <section style={{ fontFamily: FONT }} className="bg-[#FFF1E9] text-[#210000]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#D6022D]">Expertises</p>
        <h2 className="mt-4 max-w-[1080px] text-[clamp(36px,5.2vw,66px)] font-bold leading-[1.04] tracking-[-0.03em] text-[#570000]">
          Tout ce qu'il faut pour que votre{" "}
          <span style={{ fontFamily: SERIF }} className="font-normal italic tracking-normal">marque</span> et votre{" "}
          <span style={{ fontFamily: SERIF }} className="font-normal italic tracking-normal">site</span> suivent votre{" "}
          <span style={{ fontFamily: SERIF }} className="font-normal italic tracking-normal text-[#D6022D]">croissance</span>.
        </h2>
        <span className="sr-only">{heading}</span>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {SERVICES.map((s, i) => (
              <button key={s.title} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} aria-pressed={active === i}
                className={`group flex w-full items-center gap-5 border-t border-[#570000]/20 px-2 py-7 text-left transition sm:px-4 ${i === SERVICES.length - 1 ? "border-b" : ""} ${active === i ? "bg-[#FFFFFF]" : "hover:bg-[#E9C9BC]/40"}`}>
                <span className={`text-[14px] font-bold tracking-[0.12em] ${active === i ? "text-[#D6022D]" : "text-[#570000]"}`}>0{i + 1}</span>
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition ${active === i ? "bg-[#D6022D] text-[#FFFFFF]" : "bg-[#E9C9BC] text-[#570000]"}`}>
                  <s.icon className="h-5 w-5" />
                </span>
                <span className={`flex-1 text-[clamp(24px,3.4vw,40px)] font-bold leading-tight tracking-[-0.02em] transition ${active === i ? "translate-x-1 text-[#570000]" : "text-[#210000]"}`}>{s.title}</span>
                <ArrowUpRight className={`h-6 w-6 shrink-0 transition ${active === i ? "text-[#D6022D]" : "text-[#570000]/40"}`} />
              </button>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-6 overflow-hidden rounded-[28px] bg-[#FFFFFF] shadow-[0_24px_60px_rgba(87,0,0,0.16)]">
              <div className="relative min-h-[220px] p-7" style={{ background: current.grad }}>
                <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full border-[20px] border-[#FFF1E9]/30" />
                <p style={{ fontFamily: SERIF }} className="relative max-w-[300px] text-[36px] italic leading-[1.05] text-[#FFF1E9]">{current.title}</p>
                <span className="absolute bottom-6 left-7 rounded-full bg-[#FFF1E9] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#570000]">Expertise 0{active + 1} / 04</span>
              </div>
              <div className="p-7">
                <p className="text-[18px] leading-[1.55]">{current.desc}</p>
                <ul className="mt-5 space-y-2.5">
                  {current.tags.map((t) => (
                    <li key={t} className="flex items-center gap-2.5 text-[16px] font-medium text-[#570000]">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#D6022D] text-[#FFFFFF]"><Check className="h-3 w-3" strokeWidth={3} /></span>{t}
                    </li>
                  ))}
                </ul>
                <a href="#" className="group mt-7 inline-flex items-center gap-2 rounded-full bg-[#570000] px-6 py-3.5 text-[15px] font-semibold text-[#FFF1E9] transition hover:bg-[#D6022D]">
                  Découvrir l'expertise<ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
