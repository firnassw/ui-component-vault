// Norry Footer — clean-room rebuild; giant wordmark, showreel, links, newsletter, legal bar.
import { useState } from "react";
import { ArrowUpRight, Check, Play, Send } from "lucide-react";

export type NorryFooterProps = {
  brand?: string;
  tagline?: string;
};

const FONT = "'Overused Grotesk', Arial, Helvetica, sans-serif";
const SERIF = "'Instrument Serif', Georgia, serif";
const COLUMNS: { title: string; links: string[] }[] = [
  { title: "Liens utiles", links: ["Nos services", "Notre méthode", "Cas clients", "Contact"] },
  { title: "Expertises", links: ["Stratégie & Conseil", "Identité de marque", "Refonte de site web", "Visibilité (SEO/GEO)"] },
  { title: "Nous suivre", links: ["LinkedIn", "Instagram", "X (Twitter)"] },
];

export default function NorryFooter({
  brand = "Norry",
  tagline = "Norry accompagne les entreprises ambitieuses dans leur transformation digitale",
}: NorryFooterProps) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [playing, setPlaying] = useState(false);
  const submit = () => { if (email.includes("@")) setSent(true); };

  return (
    <footer style={{ fontFamily: FONT }} className="overflow-hidden bg-[#210000] text-[#FFF1E9]">
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-16 sm:px-8 lg:px-12 lg:pt-20">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div className="max-w-[560px]">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#E9C9BC]/40 px-4 py-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[#E9C9BC]">
              Premium Partner Webflow
            </p>
            <p className="mt-5 text-[clamp(24px,3vw,36px)] font-bold leading-[1.15] tracking-[-0.02em]">
              {brand} accompagne les entreprises{" "}
              <span style={{ fontFamily: SERIF }} className="font-normal italic tracking-normal text-[#E9C9BC]">ambitieuses</span>{" "}
              dans leur transformation digitale
            </p>
            <span className="sr-only">{tagline}</span>
          </div>
          <button onClick={() => setPlaying(!playing)} aria-label="Play Showreel"
            className="group flex items-center gap-3 rounded-full bg-[#FFF1E9] py-2 pl-2 pr-6 text-[15px] font-semibold text-[#570000] transition hover:bg-[#FFFFFF]">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D6022D] text-[#FFFFFF]">
              <Play className={`h-5 w-5 fill-current transition-transform ${playing ? "scale-75" : "group-hover:scale-110"}`} />
            </span>
            {playing ? "Showreel en lecture…" : "Play Showreel"}
          </button>
        </div>

        <div className="mt-14 grid gap-12 border-t border-[#E9C9BC]/20 pt-12 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#D6022D]">{col.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l}><a href="#" className="group inline-flex items-center gap-1 text-[16px] font-medium text-[#FFF1E9] transition hover:text-[#E9C9BC]">{l}<ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" /></a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5">
            <p className="max-w-[420px] text-[18px] leading-[1.5]">
              Recevez une fois par mois des nouvelles de {brand}, directement dans votre boîte mail.
            </p>
            {sent ? (
              <p className="mt-5 flex items-center gap-3 rounded-[18px] bg-[#570000] px-5 py-4 text-[16px] font-medium">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D6022D] text-[#FFFFFF]"><Check className="h-4 w-4" strokeWidth={3} /></span>
                Merci ! Votre inscription a bien été prise en compte.
              </p>
            ) : (
              <div className="mt-5 flex max-w-[480px] items-center gap-2 rounded-full bg-[#FFF1E9] p-1.5">
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="votre@email.fr"
                  className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-[16px] text-[#210000] outline-none placeholder:text-[#570000]/60" />
                <button onClick={submit} aria-label="S'inscrire"
                  className="flex shrink-0 items-center gap-2 rounded-full bg-[#D6022D] px-5 py-3 text-[15px] font-semibold text-[#FFFFFF] transition hover:bg-[#570000]">
                  <Send className="h-4 w-4" /> S'inscrire
                </button>
              </div>
            )}
            <div className="mt-6 flex gap-2">
              {["FR", "EN"].map((l, i) => (
                <span key={l} className={`rounded-full px-4 py-1.5 text-[13px] font-bold ${i === 0 ? "bg-[#FFF1E9] text-[#570000]" : "border border-[#E9C9BC]/40 text-[#E9C9BC]"}`}>{l}</span>
              ))}
            </div>
          </div>
        </div>

        <p aria-hidden className="mt-10 select-none text-center text-[clamp(96px,19vw,290px)] font-bold leading-[0.85] tracking-[-0.045em] text-[#FFF1E9]">
          {brand}<span className="text-[#D6022D]">.</span>
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-[#E9C9BC]/20 pt-6 text-[13px] text-[#E9C9BC]">
          <p>© Agence {brand} — 2026. Tous droits réservés.</p>
          <p>Siège social : Paris · Bureaux : Châtellerault</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {["Mentions légales", "Politique de confidentialité", "Nos avis Google"].map((l) => (
              <a key={l} href="#" className="transition hover:text-[#FFF1E9]">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
