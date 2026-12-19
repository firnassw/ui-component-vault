// Footer — rebuild bersih (clean room) dari section booleanSequence; teks placeholder, tanpa aset asli.
// Perkiraan: marquee raksasa dibuat dengan animasi CSS lokal, bukan aset gerak situs asli.

import { ArrowUp } from "lucide-react";

export type BooleanSequenceFooterProps = { marqueeWord?: string; statementLight?: string; statementBold?: string; rows?: [string, string][]; buttonLabel?: string };

const DEFAULT_ROWS: [string, string][] = [["SEQUENCE", "BOOLEAN"], ["SIGNS", "+ − 0 1 > <"], ["STATUS", "ALWAYS RUNNING"], ["NEXT", "BACK TO START"]];

export default function BooleanSequenceFooter({ marqueeWord = "booleanSequence", statementLight = "Two signs are enough", statementBold = "to say everything.", rows = DEFAULT_ROWS, buttonLabel = "start over" }: BooleanSequenceFooterProps) {
  const strip = (
    <span className="flex shrink-0 items-baseline gap-8 pr-8">
      <span className="font-bold">{marqueeWord}</span>
      <span style={{ WebkitTextStroke: "2px #2E4BFF", color: "transparent" }}>+ −</span>
      <span className="font-bold">0 1</span>
      <span style={{ WebkitTextStroke: "2px #2E4BFF", color: "transparent" }}>&gt; &lt;</span>
    </span>
  );

  return (
    <footer className="font-boolean overflow-hidden bg-[#E8E2D9] text-[#2E4BFF]">
      <style>{`@keyframes boolean-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      <div className="overflow-hidden border-b border-[#2E4BFF]/30 py-6 md:py-8">
        <div className="flex w-max whitespace-nowrap text-6xl leading-none tracking-tight md:text-8xl" style={{ animation: "boolean-marquee 18s linear infinite" }}>
          {strip}{strip}
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 md:px-10 md:py-24">
        <p className="max-w-xl text-3xl leading-[1.15] tracking-tight md:text-5xl">
          <span className="font-light">{statementLight} </span>
          <span className="font-bold">{statementBold}</span>
        </p>
        <div>
          <dl className="font-mono text-xs uppercase tracking-widest">
            {rows.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-8 border-t border-[#2E4BFF]/30 py-4 last:border-b">
                <dt className="opacity-70">{k}</dt>
                <dd className="text-right font-bold">{v}</dd>
              </div>
            ))}
          </dl>
          <a href="#" className="mt-10 inline-flex items-center gap-2 bg-[#2E4BFF] px-8 py-4 font-mono text-xs uppercase tracking-widest text-[#FFFFFF] hover:opacity-90">
            {buttonLabel} <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
