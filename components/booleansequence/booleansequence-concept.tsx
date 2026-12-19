// Concept — rebuild bersih (clean room) dari section booleanSequence; teks placeholder, tanpa aset asli.
// Perkiraan: chip tanda di dalam headline dibuat dari span berbingkai, bukan aset situs asli.

import { ArrowDown } from "lucide-react";

export type BooleanSequenceConceptProps = { label?: string; lineOne?: string; lineTwo?: string; lineThree?: string; chipSolid?: string; chipOutline?: string; bodySans?: string; bodyMono?: string };

export default function BooleanSequenceConcept({ label = "001 / CONCEPT", lineOne = "Two signs.", lineTwo = "One rule.", lineThree = "No neutral.", chipSolid = "TRUE +", chipOutline = "FALSE −", bodySans = "Placeholder paragraph explaining how a pair of opposing signs can generate a whole visual language, one cell at a time.", bodyMono = "PLACEHOLDER MONO NOTE — EACH CELL HOLDS ONE STATE. EACH STATE CHANGES ITS NEIGHBOURS. THE PATTERN IS THE MESSAGE." }: BooleanSequenceConceptProps) {
  return (
    <section className="font-boolean bg-[#0A0A0A] px-6 py-20 text-[#FFFFFF] md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between border-b border-[#FFFFFF]/15 pb-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#9A9A9A]">{label}</p>
          <ArrowDown className="h-4 w-4 text-[#FF2A1A]" />
        </div>
        <h2 className="mt-16 text-5xl font-bold uppercase leading-[1.02] tracking-tight text-[#FF2A1A] md:text-7xl lg:text-8xl">
          {lineOne}{" "}
          <span className="inline-flex -translate-y-2 items-center bg-[#FF2A1A] px-3 py-2 align-middle font-mono text-xs font-normal tracking-widest text-[#0A0A0A] md:text-sm">{chipSolid}</span>
          <br />{lineTwo}{" "}
          <span className="inline-flex -translate-y-2 items-center border border-[#FF2A1A] px-3 py-2 align-middle font-mono text-xs font-normal tracking-widest text-[#FF2A1A] md:text-sm">{chipOutline}</span>
          <br />{lineThree}
        </h2>
        <div className="mt-20 grid gap-12 md:grid-cols-2">
          <div aria-hidden className="hidden md:block" />
          <div className="grid gap-10 text-[#FF2A1A] sm:grid-cols-2">
            <p className="text-base leading-relaxed md:text-lg">{bodySans}</p>
            <p className="font-mono text-xs uppercase leading-loose tracking-widest">{bodyMono}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
