// Norry Team — clean-room rebuild; oxblood band, role chips, method link.
import { useState } from "react";
import { ArrowUpRight, Heart, PenTool, Code2, Compass, Megaphone } from "lucide-react";

export type NorryTeamProps = {
  heading?: string;
  ctaLabel?: string;
};

const FONT = "'Overused Grotesk', Arial, Helvetica, sans-serif";
const SERIF = "'Instrument Serif', Georgia, serif";
const ROLES = [
  { icon: Compass, label: "Stratèges", note: "Ils cadrent le cap avant le premier pixel." },
  { icon: PenTool, label: "Designers", note: "Ils dessinent la marque et le site, ensemble." },
  { icon: Megaphone, label: "Copywriters", note: "Ils écrivent ce que vos clients retiennent." },
  { icon: Code2, label: "Développeurs", note: "Ils livrent ce qui a été promis, sans passation." },
];

export default function NorryTeam({
  heading = "UNE ÉQUIPE VRAIMENT PASSIONNÉE",
  ctaLabel = "Voir notre méthode",
}: NorryTeamProps) {
  const [active, setActive] = useState(0);

  return (
    <section style={{ fontFamily: FONT }} className="bg-[#FFF1E9] px-3 py-3 text-[#210000] sm:px-5 sm:py-5">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] bg-[#570000] px-6 py-16 text-[#FFF1E9] sm:px-10 lg:px-16 lg:py-24">
        <div aria-hidden className="absolute -right-24 -top-24 h-96 w-96 rounded-full border-[36px] border-[#D6022D]/40" />
        <div aria-hidden className="absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-[#D6022D]/25 blur-2xl" />

        <div className="relative grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.18em] text-[#E9C9BC]">
              <Heart className="h-4 w-4 fill-[#D6022D] text-[#D6022D]" /> L'équipe
            </p>
            <h2 className="mt-5 text-[clamp(40px,6vw,84px)] font-bold uppercase leading-[0.98] tracking-[-0.03em]">
              Une équipe<br />
              <span style={{ fontFamily: SERIF }} className="font-normal normal-case italic tracking-normal text-[#E9C9BC]">vraiment</span>{" "}
              passionnée
            </h2>
            <span className="sr-only">{heading}</span>
            <p className="mt-7 max-w-[620px] text-[19px] leading-[1.6] text-[#FFF1E9]">
              Stratèges, designers, copywriters, développeurs travaillent ensemble. Celles et ceux qui cadrent
              votre projet sont les mêmes qui le dessinent et le livrent.{" "}
              <span style={{ fontFamily: SERIF }} className="text-[22px] italic text-[#E9C9BC]">Pas de passation</span>,
              pas de prestataire à coordonner, pas de message perdu en route.
            </p>
            <a href="#" className="group mt-9 inline-flex items-center gap-2 rounded-full bg-[#D6022D] px-7 py-4 text-[16px] font-semibold text-[#FFFFFF] transition hover:bg-[#FFF1E9] hover:text-[#570000]">
              {ctaLabel}<ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="lg:col-span-5">
            <div className="flex flex-wrap gap-2.5">
              {ROLES.map((r, i) => (
                <button key={r.label} onClick={() => setActive(i)} aria-pressed={active === i}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-[16px] font-semibold transition ${active === i ? "bg-[#FFF1E9] text-[#570000]" : "border border-[#E9C9BC]/50 text-[#FFF1E9] hover:border-[#FFF1E9]"}`}>
                  <r.icon className={`h-4 w-4 ${active === i ? "text-[#D6022D]" : "text-[#E9C9BC]"}`} />{r.label}
                </button>
              ))}
            </div>
            <div className="mt-6 min-h-[190px] rounded-[24px] bg-[#210000] p-7">
              <p style={{ fontFamily: SERIF }} className="text-[34px] italic leading-tight text-[#E9C9BC]">{ROLES[active].label}</p>
              <p className="mt-3 text-[17px] leading-[1.55] text-[#FFF1E9]">{ROLES[active].note}</p>
              <div className="mt-6 flex gap-2">
                {ROLES.map((r, i) => (
                  <span key={r.label} className={`h-1.5 rounded-full transition-all ${active === i ? "w-10 bg-[#D6022D]" : "w-4 bg-[#E9C9BC]/40"}`} />
                ))}
              </div>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4 text-center">
              {[["Think", "01"], ["Build", "02"], ["Run", "03"]].map(([l, n]) => (
                <div key={l} className="rounded-[18px] border border-[#E9C9BC]/35 px-3 py-4">
                  <p className="text-[12px] font-bold tracking-[0.16em] text-[#D6022D]">{n}</p>
                  <p className="mt-1 text-[18px] font-bold">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
