// Fine Acts — Journal: rebuild bersih dari pengukuran layout, nilai adalah aproksimasi terukur, teks placeholder.
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export type FineActsJournalProps = { heading?: string; articles?: { title: string; date: string; summary: string }[]; viewAllLabel?: string };

export default function FineActsJournal({ heading = "JOURNAL", articles = [{ title: "Notes on making work people remember", date: "Dec 2026", summary: "A short placeholder summary about process, craft and curiosity." }, { title: "What we learned launching in public", date: "Nov 2026", summary: "Placeholder notes on experiments, feedback and iteration." }, { title: "Design systems without the boredom", date: "Oct 2026", summary: "Placeholder thoughts on structure that still leaves room to play." }], viewAllLabel = "View all articles" }: FineActsJournalProps) {
  const [active, setActive] = useState(0);
  const article = articles[active];
  return (
    <section className="font-fineacts overflow-hidden bg-[#AFAFAF] px-6 py-16 text-[#050505]">
      <h2 className="whitespace-nowrap text-[90px] font-bold leading-none md:text-[340px]">{heading}</h2>
      <div className="mt-8 flex items-center justify-between">
        <div className="flex gap-6">{articles.map((a, i) => <button key={a.title} onClick={() => setActive(i)} className={`text-sm ${active === i ? "underline underline-offset-4" : ""}`}>0{i + 1}</button>)}</div>
        <a href="#" className="inline-flex items-center gap-2 text-sm uppercase">{viewAllLabel}<ArrowUpRight size={16} /></a>
      </div>
      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <div><h3 className="text-4xl leading-tight">{article.title}</h3><p className="mt-4 text-sm uppercase">{article.date}</p><p className="mt-4 max-w-md text-base">{article.summary}</p></div>
        <div className="h-[320px] rounded-sm" style={{ background: "linear-gradient(135deg,#FFB7F5,#A9DEF7)" }} />
      </div>
    </section>
  );
}
