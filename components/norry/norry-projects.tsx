// Norry Projects — clean-room rebuild; testimonial cards with engagement stats on cream.
import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote, Star } from "lucide-react";

export type NorryProjectsProps = {
  heading?: string;
  ctaLabel?: string;
};

const FONT = "'Overused Grotesk', Arial, Helvetica, sans-serif";
const SERIF = "'Instrument Serif', Georgia, serif";
const CARDS = [
  { quote: "Notre site est canon et, cerise sur le gâteau, nous avons reçu un lead 2 jours après sa mise en ligne.", name: "Simon", role: "Cofondateur", company: "Santé & Co", stat: "2 jours", statLabel: "avant le premier lead", grad: "linear-gradient(140deg,#D6022D,#570000)" },
  { quote: "En plus d'un site incroyable, on a aujourd'hui un taux d'engagement supérieur à 55 %, et +10 % sur la conversion globale !", name: "Erin", role: "Head of marketing", company: "Fintech Studio", stat: "+55 %", statLabel: "d'engagement", grad: "linear-gradient(140deg,#570000,#210000)" },
  { quote: "En plus d'une collaboration très fluide, le jour de la mise en ligne, on a reçu un lead qui a complètement rentabilisé le site !", name: "Grégoire", role: "Cofondateur", company: "Média Groupe", stat: "Jour J", statLabel: "site rentabilisé", grad: "linear-gradient(140deg,#E9C9BC,#D6022D)" },
  { quote: "J'ai adoré avoir quelqu'un en face de moi qui me challengeait, qui me comprenait. On a enfin un site qu'on est fier de montrer.", name: "Clément", role: "Responsable de production", company: "Bâtiment & Associés", stat: "100 %", statLabel: "fier de le montrer", grad: "linear-gradient(140deg,#210000,#570000)" },
];

export default function NorryProjects({
  heading = "Nous avons accompagné +150 projets depuis 2022",
  ctaLabel = "Voir nos cas clients",
}: NorryProjectsProps) {
  const [index, setIndex] = useState(0);
  const move = (d: number) => setIndex((index + d + CARDS.length) % CARDS.length);

  return (
    <section style={{ fontFamily: FONT }} className="bg-[#FFF1E9] text-[#210000]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-[820px]">
            <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em] text-[#D6022D]">
              <Star className="h-4 w-4 fill-current" /> Cas clients
            </p>
            <h2 className="mt-4 text-[clamp(36px,5.4vw,68px)] font-bold leading-[1.02] tracking-[-0.03em] text-[#570000]">
              Nous avons accompagné{" "}
              <span style={{ fontFamily: SERIF }} className="font-normal italic tracking-normal text-[#D6022D]">+150 projets</span>{" "}
              depuis 2022
            </h2>
            <p className="mt-5 max-w-[640px] text-[18px] leading-[1.55]">
              Santé, finance, tech… Des boîtes qui avaient grandi plus vite que leur image. Une marque, un site,
              parfois les deux&nbsp;: on a repris le sujet là où ça coinçait.
            </p>
            <span className="sr-only">{heading}</span>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => move(-1)} aria-label="Précédent" className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#570000] text-[#570000] transition hover:bg-[#570000] hover:text-[#FFF1E9]"><ArrowLeft className="h-5 w-5" /></button>
            <button onClick={() => move(1)} aria-label="Suivant" className="flex h-12 w-12 items-center justify-center rounded-full bg-[#570000] text-[#FFF1E9] transition hover:bg-[#D6022D]"><ArrowRight className="h-5 w-5" /></button>
            <a href="#" className="group ml-2 hidden items-center gap-2 rounded-full bg-[#D6022D] px-6 py-3.5 text-[15px] font-semibold text-[#FFFFFF] transition hover:bg-[#570000] md:inline-flex">
              {ctaLabel}<ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {CARDS.map((c, i) => (
            <article key={c.name} onClick={() => setIndex(i)}
              className={`group flex min-h-[460px] cursor-pointer flex-col overflow-hidden rounded-[26px] bg-[#FFFFFF] text-left transition duration-300 ${index === i ? "shadow-[0_28px_60px_rgba(87,0,0,0.22)] ring-2 ring-[#D6022D]" : "shadow-[0_10px_30px_rgba(87,0,0,0.08)] hover:-translate-y-1.5"}`}>
              <div className="relative h-[150px] shrink-0 overflow-hidden" style={{ background: c.grad }}>
                <div aria-hidden className="absolute -right-8 -top-8 h-32 w-32 rounded-full border-[16px] border-[#FFF1E9]/30" />
                <p style={{ fontFamily: SERIF }} className="absolute bottom-4 left-5 text-[30px] italic leading-none text-[#FFF1E9]">{c.company}</p>
                <span className="absolute right-4 top-4 rounded-full bg-[#FFF1E9] px-3 py-1 text-[12px] font-bold uppercase tracking-[0.1em] text-[#570000]">Cas 0{i + 1}</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <Quote className="h-6 w-6 fill-[#D6022D] text-[#D6022D]" />
                <p className="mt-3 flex-1 text-[17px] leading-[1.5] text-[#210000]">«&nbsp;{c.quote}&nbsp;»</p>
                <div className="mt-6 flex items-end justify-between gap-4 border-t border-[#E9C9BC] pt-5">
                  <div>
                    <p className="text-[16px] font-bold text-[#570000]">{c.name}</p>
                    <p className="text-[13px] text-[#570000]">{c.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[28px] font-bold leading-none tracking-[-0.02em] text-[#D6022D]">{c.stat}</p>
                    <p className="mt-1 text-[12px] font-medium text-[#570000]">{c.statLabel}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between">
          <div className="flex gap-2">
            {CARDS.map((c, i) => (
              <button key={c.name} onClick={() => setIndex(i)} aria-label={`Témoignage ${i + 1}`}
                className={`h-2 rounded-full transition-all ${index === i ? "w-10 bg-[#D6022D]" : "w-2 bg-[#E9C9BC] hover:bg-[#570000]"}`} />
            ))}
          </div>
          <a href="#" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#570000] underline decoration-[#D6022D] decoration-2 underline-offset-4 hover:text-[#D6022D]">
            Voir le témoignage <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
