// Fine Acts — Footer: rebuild bersih dari pengukuran layout, nilai adalah aproksimasi terukur, teks placeholder.
export type FineActsFooterProps = { word?: string; navLinks?: string[]; socialLinks?: string[]; slogan?: string };

const rotations = [-4, 3, -2, 5, -3, 2, -5, 4];

export default function FineActsFooter({ word = "FINEACTS", navLinks = ["Work", "About", "Services", "Journal", "Contact"], socialLinks = ["Instagram", "LinkedIn", "Behance", "X"], slogan = "Make it matter" }: FineActsFooterProps) {
  return (
    <footer className="font-fineacts overflow-hidden bg-[#FFFFFF] px-6 pb-10 pt-16 text-[#050505]">
      <div className="flex justify-between" aria-label={word}>
        {word.split("").map((ch, i) => <span key={i} className="text-[80px] font-bold leading-none md:text-[300px]" style={{ transform: `rotate(${rotations[i % rotations.length]}deg)` }}>{ch}</span>)}
      </div>
      <div className="mt-16 flex flex-col gap-10 md:flex-row md:items-end">
        <p className="max-w-[140px] text-sm font-bold uppercase leading-tight">{slogan}</p>
        <nav className="flex flex-col gap-1">{navLinks.map((l) => <a key={l} href="#" className="text-xl hover:underline">{l}</a>)}</nav>
        <nav className="flex flex-col gap-1">{socialLinks.map((l) => <a key={l} href="#" className="text-xl hover:underline">{l}</a>)}</nav>
      </div>
    </footer>
  );
}
