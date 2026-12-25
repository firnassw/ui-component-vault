import { useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

interface UzuNavbarProps { brand?: string; links?: string[]; }

export default function UzuNavbar({ brand = "UZU", links = ["Home", "Selected", "Studio", "Gyangyan", "Archive", "Contact"] }: UzuNavbarProps) {
  const [open, setOpen] = useState(false);
  return (
    <header style={{fontFamily:"'Neue Haas Grotesk Display','Helvetica Neue',Arial,sans-serif"}} className="relative bg-[#F2F2F2] px-5 py-5 text-[#020305] sm:px-8">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between">
        <a href="#" className="bg-[#020305] px-4 py-2 text-[13px] font-bold uppercase tracking-[0.18em] text-[#F2F2F2]">{brand}</a>
        <p className="hidden text-[11px] uppercase tracking-[0.14em] text-[#6A6A6A] md:block">A creative label — Tokyo</p>
        <button onClick={() => setOpen(!open)} className="flex items-center gap-8 bg-[#020305] px-4 py-2 text-[12px] font-bold uppercase tracking-[0.18em] text-[#F2F2F2]">
          <ArrowRight size={14} /> {open ? "Close" : "Index"} {open ? <X size={14} /> : <ArrowLeft size={14} />}
        </button>
      </div>
      {open && <nav className="mx-auto mt-10 grid max-w-[1440px] border-t border-[#020305]">
        {links.map((l, i) => <a key={l} href="#" className="group flex items-baseline gap-5 border-b border-[#D1D1D1] py-3 uppercase">
          <span className="text-[11px] text-[#FF3C64]">{String(i + 1).padStart(2, "0")}</span>
          <span className="text-[clamp(34px,6vw,72px)] font-medium leading-none tracking-[-0.03em] group-hover:text-[#FF3C64]">{l}</span>
        </a>)}
        <p className="py-4 text-[11px] uppercase tracking-[0.14em] text-[#6A6A6A]">JP / EN — Copy address</p>
      </nav>}
    </header>
  );
}
