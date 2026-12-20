// Essence — rebuild bersih (clean room) dari section essenza Koèsia; teks placeholder.
// Statement besar kiri, tiga kata Forma/Comfort/Emozione, dua paragraf material di kanan.

import { Leaf } from "lucide-react";

export type KoesiaEssenceProps = {
  brand?: string;
  statement?: string;
  words?: string[];
  paragraphs?: string[];
};

export default function KoesiaEssence({
  brand = "koèsia",
  statement = "La stampa 3D diventa un linguaggio progettuale: imbottiti e complementi unici, riconoscibili, pensati per unire identità, comfort e ricerca materica.",
  words = ["Forma.", "Comfort.", "Emozione."],
  paragraphs = [
    "Ogni prodotto prende vita da un processo in cui innovazione, sensibilità formale e scelta dei materiali concorrono a creare esperienze destinate a durare.",
    "Materiali riciclabili o naturali, come l'argilla, che nascono dalla natura e alla natura ritornano.",
  ],
}: KoesiaEssenceProps) {
  return (
    <section className="bg-[#FAF5EB] text-[#32322E]" style={{ fontFamily: "'Mundial', 'Saans', system-ui, sans-serif" }}>
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#725740]">Essenza — {brand}</p>
        <div className="mt-10 grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-medium lowercase leading-[1.05] tracking-tight md:text-6xl">{statement}</h2>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2">
              {words.map((word, i) => (
                <span key={word} className={`text-3xl font-medium lowercase tracking-tight md:text-5xl ${i === 1 ? "text-[#725740]" : i === 2 ? "text-[#B8B3AB]" : ""}`}>{word}</span>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-end gap-8 lg:pl-16">
            {paragraphs.map((text) => (
              <p key={text} className="border-t border-[#B8B3AB]/60 pt-6 text-lg leading-relaxed text-[#32322E]/80">{text}</p>
            ))}
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#725740]">
              <Leaf className="h-4 w-4" /> Materiali naturali e riciclabili
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
