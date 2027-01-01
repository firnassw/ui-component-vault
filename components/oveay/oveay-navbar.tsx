import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
export interface OveayNavbarProps { brand?: string; links?: string[]; }
export default function OveayNavbar({ brand = "Mara Voss", links = ["Works", "About", "Contact"] }: OveayNavbarProps) {
  const [active, setActive] = useState(0);
  return (
    <header className="relative w-full overflow-hidden bg-[#000000] px-[7px] py-[7px] text-[#FFFFFF]" style={{fontFamily:"Inter,'Suisse Intl',system-ui,sans-serif"}}>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-40%,rgba(255,255,255,0.22),transparent_60%),linear-gradient(180deg,#0A0A0A,#000000)]" />
      <div className="relative flex items-start justify-end">
        <a href="#" onClick={(e) => e.preventDefault()} className="absolute left-[0px] top-[0px] whitespace-nowrap text-[clamp(9px,2.2vw,26px)] font-semibold uppercase leading-[0.9] tracking-[-0.05em] transition-opacity duration-200 hover:opacity-60 md:left-1/2 md:-translate-x-1/2">{brand}</a>
        <nav className="flex items-start gap-[5px] md:gap-[10px]">
          {links.map((link, i) => (
            <a key={link} href={"#" + link.toLowerCase()} onClick={(e) => { e.preventDefault(); setActive(i); }} className={"group flex items-start gap-[2px] text-[clamp(9px,2.2vw,26px)] font-semibold uppercase leading-[0.9] tracking-[-0.05em] transition-opacity duration-200 hover:opacity-60 " + (active === i ? "opacity-100" : "opacity-70")}>{link}<ArrowUpRight className="mt-[2px] h-[0.55em] w-[0.55em] opacity-0 transition-opacity group-hover:opacity-100" /></a>
          ))}
        </nav>
      </div>
    </header>
  );
}
