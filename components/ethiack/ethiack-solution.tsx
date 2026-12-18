// Solution — rebuild bersih (clean room) dari section Ethiack; teks placeholder, tanpa aset asli.
// Perkiraan: pola pixel/scanline dan ilustrasi diganti CSS/div, bukan gambar situs asli.

import { ArrowDown } from "lucide-react";

export type EthiackSolutionProps = { label?: string; statement?: string; highlight?: string };

export default function EthiackSolution({ label = "The solution", statement = "An autonomous hacker that tests your perimeter continuously, not once a year.", highlight = "autonomous hacker" }: EthiackSolutionProps) {
  const parts = statement.split(highlight);
  return (
    <section className="font-ethiack bg-[#041613] px-6 py-20 text-[#FFFFFF] md:py-32">
      <div className="mx-auto flex min-h-[420px] max-w-6xl flex-col">
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-[#63F28A]">{"// "}{label}</p>
        <h2 className="font-ethiack-pixel mt-10 max-w-4xl text-4xl font-medium leading-[1.15] md:text-6xl">
          {parts.map((part, i) => (
            <span key={i}>{part}{i < parts.length - 1 && <span className="text-[#63F28A]">{highlight}</span>}</span>
          ))}
        </h2>
        <div className="mt-auto flex items-center gap-3 pt-24 font-mono text-[11px] uppercase tracking-[0.3em] text-[#CFF7D8]/60">
          <ArrowDown className="h-4 w-4 animate-bounce text-[#63F28A]" /> keep scrolling
        </div>
      </div>
    </section>
  );
}
