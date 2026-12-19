// Showcase — rebuild bersih (clean room) dari section The Content Architecture; teks placeholder, tanpa aset asli.
// Perkiraan: thumbnail proyek diganti grid karakter mono dither, bukan gambar situs asli.

import { ArrowUpRight } from "lucide-react";

export type ContentArchShowcaseProps = { title?: string; subtitle?: string; projects?: { name: string; year: string; studio: string; award: string; seed: number }[] };

const DEFAULT_PROJECTS = [
  { name: "Project Alpha", year: "2026", studio: "Studio Placeholder", award: "Site of the Day", seed: 3 },
  { name: "Project Beta", year: "2026", studio: "Studio Placeholder", award: "Honoree", seed: 7 },
  { name: "Project Gamma", year: "2025", studio: "Studio Placeholder", award: "Nominee", seed: 11 },
  { name: "Project Delta", year: "2025", studio: "Studio Placeholder", award: "Site of the Day", seed: 5 },
  { name: "Project Epsilon", year: "2025", studio: "Studio Placeholder", award: "Honoree", seed: 13 },
  { name: "Project Zeta", year: "2024", studio: "Studio Placeholder", award: "Nominee", seed: 17 },
];

const CHARS = " .:-=+*#%@";

function dither(seed: number) {
  const rows: string[] = [];
  for (let y = 0; y < 14; y++) {
    let row = "";
    for (let x = 0; x < 44; x++) {
      const v = Math.sin((x + seed) * 0.32) + Math.cos((y - seed) * 0.55) + Math.sin((x + y) * 0.14);
      row += CHARS[Math.max(0, Math.min(9, Math.floor(((v + 3) / 6) * 10)))];
    }
    rows.push(row);
  }
  return rows.join("\n");
}

export default function ContentArchShowcase({ title = "Built with the kit", subtitle = "Placeholder paragraph introducing selected projects shipped on this content foundation.", projects = DEFAULT_PROJECTS }: ContentArchShowcaseProps) {
  return (
    <section className="font-tca bg-[#F1EEE4] px-6 py-20 text-[#1B1B1B] md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">{title}</h2>
        <p className="mt-5 max-w-xl leading-relaxed text-[#8A8578]">{subtitle}</p>
        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {projects.map((project) => (
            <a key={project.name} href="#" className="group block">
              <div className="overflow-hidden rounded-md border border-dotted border-[#8A8578] bg-[#1B1B1B] p-4 transition-colors group-hover:bg-[#FFFFFF]">
                <pre className="overflow-hidden font-mono text-[10px] leading-[1.15] text-[#F1EEE4] transition-colors group-hover:text-[#1B1B1B]" aria-hidden="true">{dither(project.seed)}</pre>
              </div>
              <div className="mt-4 flex items-start justify-between gap-4 font-mono text-[11px] uppercase tracking-widest">
                <div>
                  <p className="text-[13px]">{project.name} — {project.year}</p>
                  <p className="mt-1.5 text-[#8A8578]">{project.studio} · {project.award}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#FF7A00]" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
