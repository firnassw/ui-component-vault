import { useState } from "react";
import { Plus } from "lucide-react";

interface UzuServicesProps { heading?: string; note?: string; }

const GROUPS: [string, string[]][] = [
  ["Direction", ["Creative Direction", "Art Direction", "Design Direction", "Web Direction", "Film Direction"]],
  ["Graphic & Brand", ["Graphic Design", "Brand Design", "Editorial Design", "Type Design", "Illustration"]],
  ["Web & Digital", ["Web Design", "Front-end Development", "Creative Development", "Web Motion Design"]],
  ["Film & Photo", ["Photography", "Film Production", "Cinematography", "Film Editing", "Motion Design", "Animation"]],
  ["3D & CG", ["3D Design", "3D Production", "CG Production", "VFX"]],
  ["Product & Package", ["Product Design", "Industrial Design", "Package Design"]],
  ["Space & Interior", ["Interior Design", "Spatial Design", "Exhibition Design", "Set Design", "Installation"]],
  ["Words & Planning", ["Planning", "Copywriting", "Editing", "Brand Strategy", "Content Planning"]],
];

export default function UzuServices({ heading = "What we do", note = "Eight disciplines, one vortex." }: UzuServicesProps) {
  const [open, setOpen] = useState(0);
  return (
    <section style={{fontFamily:"'Neue Haas Grotesk Display','Helvetica Neue',Arial,sans-serif"}} className="bg-[#020305] px-5 py-20 text-[#F2F2F2] sm:px-8">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 style={{fontFamily:"'PP Eiko',Georgia,serif"}} className="text-[clamp(42px,6vw,84px)] leading-none">{heading}</h2>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#D1D1D1]">{note}</p>
        </div>
        <div className="mt-14 grid gap-x-12 md:grid-cols-2">
          {GROUPS.map(([name, items], i) => (
            <div key={name} className="border-t border-[#3C3C3C]">
              <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between py-5 text-left uppercase">
                <span className="flex items-baseline gap-4"><span className="text-[11px] text-[#FF3C64]">{String(i + 1).padStart(2, "0")}</span><span className="text-[clamp(22px,3vw,38px)] font-medium leading-none tracking-[-0.02em]">{name}</span></span>
                <Plus size={22} className={open === i ? "rotate-45 text-[#FF3C64] transition" : "transition"} />
              </button>
              {open === i && <ul className="flex flex-wrap gap-2 pb-6">{items.map(item => <li key={item} className="rounded-full border border-[#6A6A6A] px-3 py-1 text-[12px] text-[#D1D1D1]">{item}</li>)}</ul>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
