// Repo — rebuild bersih (clean room) dari section The Content Architecture; teks placeholder, tanpa aset asli.
// Perkiraan: panel IDE diganti div mono dan teks markdown placeholder, bukan tangkapan layar asli.

import { useState } from "react";
import { ChevronRight, File, Folder, Search, Terminal, X } from "lucide-react";

export type ContentArchRepoProps = { title?: string; files?: string[]; editions?: string[] };

const CONTENT: Record<string, string[]> = {
  "NEXT.JS": ["# Content Architecture", "", "Placeholder markdown describing the", "Next.js edition of the starter kit.", "", "- app/ routes and layouts", "- content/ schemas and blocks", "- lib/ data helpers"],
  ASTRO: ["# Content Architecture", "", "Placeholder markdown describing the", "Astro edition of the starter kit.", "", "- src/pages/ routes", "- src/content/ collections", "- src/lib/ data helpers"],
};

export default function ContentArchRepo({ title = "Inside the repository", files = ["README.md", "content.config.ts", "blocks.tsx", "editor.tsx", "deploy.md"], editions = ["NEXT.JS", "ASTRO"] }: ContentArchRepoProps) {
  const [edition, setEdition] = useState(editions[0]);
  const [activeFile, setActiveFile] = useState(files[0]);
  const [showTerminal, setShowTerminal] = useState(true);
  return (
    <section className="font-tca bg-[#F1EEE4] px-6 py-20 text-[#1B1B1B] md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">{title}</h2>
        <div className="mt-12 overflow-hidden rounded-md border border-dotted border-[#8A8578] bg-[#FFFFFF]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dotted border-[#8A8578] bg-[#E4DFD2] px-4 py-2.5">
            <div className="flex overflow-hidden rounded-sm border border-dotted border-[#8A8578] font-mono text-[11px] uppercase tracking-widest">
              {editions.map((e) => (
                <button key={e} onClick={() => setEdition(e)} className={`px-4 py-1.5 ${edition === e ? "bg-[#1B1B1B] text-[#F1EEE4]" : "hover:bg-[#FFFFFF]"}`}>{e}</button>
              ))}
            </div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest">
              <button onClick={() => setShowTerminal((s) => !s)} className="inline-flex items-center gap-1.5 rounded-sm border border-dotted border-[#8A8578] px-3 py-1.5 hover:bg-[#FFFFFF]"><Terminal className="h-3.5 w-3.5" /> {showTerminal ? "Hide terminal" : "Show terminal"}</button>
              <button aria-label="Search files" className="grid h-8 w-8 place-items-center rounded-sm border border-dotted border-[#8A8578] hover:bg-[#FFFFFF]"><Search className="h-3.5 w-3.5" /></button>
            </div>
          </div>
          <div className="grid md:grid-cols-[220px_1fr_48px]">
            <aside className="border-b border-dotted border-[#8A8578] p-4 font-mono text-[11px] uppercase tracking-widest md:border-b-0 md:border-r">
              <p className="mb-3 flex items-center gap-1.5 text-[#8A8578]"><Folder className="h-3.5 w-3.5" /> {edition} / SRC</p>
              {files.map((f) => (
                <button key={f} onClick={() => setActiveFile(f)} className={`flex w-full items-center gap-1.5 rounded-sm px-2 py-1.5 text-left ${activeFile === f ? "bg-[#1B1B1B] text-[#F1EEE4]" : "hover:bg-[#E4DFD2]"}`}>
                  <ChevronRight className="h-3 w-3" /><File className="h-3.5 w-3.5" /> {f}
                </button>
              ))}
            </aside>
            <div className="min-h-[300px] p-6 font-mono text-[13px] leading-7">
              <p className="mb-4 inline-flex items-center gap-2 rounded-sm bg-[#E4DFD2] px-3 py-1 text-[11px] uppercase tracking-widest">{activeFile} <X className="h-3 w-3" /></p>
              {(CONTENT[edition] ?? CONTENT["NEXT.JS"]).map((line, i) => (
                <p key={i} className={line.startsWith("#") ? "text-base font-bold" : "text-[#8A8578]"}>{line || " "}</p>
              ))}
            </div>
            <div className="hidden flex-col gap-1.5 border-l border-dotted border-[#8A8578] p-3 md:flex" aria-hidden="true">
              {[32, 20, 28, 14, 24, 18, 30, 16, 22, 12].map((w, i) => (
                <span key={i} className={`h-1 rounded-full ${i === 0 ? "bg-[#FF7A00]" : "bg-[#E4DFD2]"}`} style={{ width: w }} />
              ))}
            </div>
          </div>
          {showTerminal && (
            <div className="border-t border-dotted border-[#8A8578] bg-[#1B1B1B] px-5 py-4 font-mono text-[12px] leading-6 text-[#F1EEE4]">
              <p><span className="text-[#FF7A00]">$</span> npm run dev</p>
              <p className="text-[#8A8578]">Placeholder terminal output — local server ready.</p>
            </div>
          )}
          <div className="flex flex-wrap justify-between gap-3 bg-[#1B1B1B] px-5 py-2 font-mono text-[10px] uppercase tracking-widest text-[#F1EEE4]">
            <span>{edition} edition</span><span>{activeFile}</span><span className="text-[#FF7A00]">● Ready</span>
          </div>
        </div>
      </div>
    </section>
  );
}
