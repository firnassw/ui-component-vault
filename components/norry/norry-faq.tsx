// Norry FAQ — clean-room rebuild; accordion of pre-project questions on cream.
import { useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";

export type NorryFaqProps = {
  heading?: string;
  intro?: string;
};

const FONT = "'Overused Grotesk', Arial, Helvetica, sans-serif";
const SERIF = "'Instrument Serif', Georgia, serif";
const ITEMS = [
  { q: "Où est basée Norry ?", a: "Notre siège est à Paris et nos bureaux à Châtellerault. Nous travaillons aussi à distance, en visio, avec des entreprises partout en France, en Belgique, en Suisse et au Luxembourg." },
  { q: "Mon site sera-t-il visible dans Google et dans les IA ?", a: "Chaque site part d'un socle SEO et GEO : recherches visées page par page, redirections, balisage structuré, fichier llms.txt. Ensuite, nous pilotons chaque mois votre visibilité dans Google et les réponses des IA." },
  { q: "Travaillez-vous uniquement sur Webflow ?", a: "Non. Nous sommes Premium Partner Webflow, mais nous développons aussi sur WordPress, Shopify, Sanity et Prismic. Nous conseillons l'outil selon votre besoin et votre équipe, pas l'inverse." },
  { q: "Combien de temps dure un projet ?", a: "Une refonte de site prend de 1 mois et demi à 3 mois, un projet d'identité de marque de 2 à 6 semaines. Une seule interlocutrice veille au calendrier du début à la livraison." },
  { q: "Combien coûte un projet avec Norry ?", a: "Une refonte de site démarre à 5 000 €, une identité de marque à 3 500 € HT, un accompagnement SEO et GEO à 790 € HT par mois. Chiffre précis après un premier appel, avant tout devis." },
  { q: "Avec quelles entreprises travaillez-vous ?", a: "Des entreprises établies, en croissance, dont la marque et le site ne reflètent plus la réalité : santé, finance, tech, industrie, services. Plus de 150 projets accompagnés depuis 2022." },
];

export default function NorryFaq({
  heading = "Vos questions, nos réponses",
  intro = "Les questions que nos clients nous posent le plus souvent avant de démarrer un projet.",
}: NorryFaqProps) {
  const [open, setOpen] = useState(0);

  return (
    <section style={{ fontFamily: FONT }} className="bg-[#FFF1E9] text-[#210000]">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-24">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-8">
            <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#D6022D]">FAQ</p>
            <h2 className="mt-4 text-[clamp(38px,4.6vw,60px)] font-bold leading-[1.02] tracking-[-0.03em] text-[#570000]">
              Vos questions,{" "}
              <span style={{ fontFamily: SERIF }} className="font-normal italic tracking-normal text-[#D6022D]">nos réponses</span>
            </h2>
            <span className="sr-only">{heading}</span>
            <p className="mt-5 max-w-[380px] text-[18px] leading-[1.55]">{intro}</p>
            <div className="mt-8 rounded-[24px] bg-[#570000] p-6 text-[#FFF1E9]">
              <p style={{ fontFamily: SERIF }} className="text-[28px] italic leading-tight">Un projet en tête&nbsp;?</p>
              <p className="mt-2 text-[15px] leading-relaxed text-[#E9C9BC]">On en discute ensemble, sans engagement.</p>
              <a href="#" className="group mt-5 inline-flex items-center gap-2 rounded-full bg-[#D6022D] px-5 py-3 text-[15px] font-semibold text-[#FFFFFF] transition hover:bg-[#FFF1E9] hover:text-[#570000]">
                Prendre rendez-vous<ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          {ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className={`border-t border-[#570000]/20 ${i === ITEMS.length - 1 ? "border-b" : ""}`}>
                <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}
                  className="flex w-full items-center gap-5 px-2 py-6 text-left sm:px-4">
                  <span className={`text-[14px] font-bold tracking-[0.12em] ${isOpen ? "text-[#D6022D]" : "text-[#570000]"}`}>0{i + 1}</span>
                  <span className={`flex-1 text-[clamp(20px,2.6vw,30px)] font-bold leading-tight tracking-[-0.02em] transition ${isOpen ? "text-[#570000]" : "text-[#210000]"}`}>{item.q}</span>
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition ${isOpen ? "bg-[#D6022D] text-[#FFFFFF]" : "bg-[#E9C9BC] text-[#570000]"}`}>
                    {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-2 pb-8 sm:px-4 lg:pl-[68px]">
                    <p className="max-w-[720px] rounded-[20px] bg-[#FFFFFF] p-6 text-[17px] leading-[1.6] shadow-[0_12px_34px_rgba(87,0,0,0.10)]">{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
