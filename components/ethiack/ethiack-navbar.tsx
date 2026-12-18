// Navbar — rebuild bersih (clean room) dari section Ethiack; teks placeholder, tanpa aset asli.
// Perkiraan: pola pixel/scanline dan ilustrasi diganti CSS/div, bukan gambar situs asli.

import { useState } from "react";
import { ChevronDown, Menu, Plus, X } from "lucide-react";

export type EthiackNavbarProps = { logo?: string; links?: string[]; ctaLabel?: string };
const TABS = ["Index.page", "Issue.section", "Hackian.section", "SeeTestAct.section", "Platform.section", "UseCases.section"];
const CODE = [["const", " target", " = scan();"], ["if", " (exposed)", " patch();"], ["await", " hackian", ".run();"], ["return", " report", ";"]];

export default function EthiackNavbar({ logo = "ethiack", links = ["Platform", "Hackian", "Use Cases", "Pricing", "About", "Info Hub", "Login"], ctaLabel = "Try" }: EthiackNavbarProps) {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Index.page");
  return (
    <div className="font-ethiack relative h-40 overflow-hidden bg-[#041613] px-6 text-[#FFFFFF]">
      <div className="flex items-center gap-1 overflow-x-auto border-b border-[#FFFFFF]/10 pt-3 font-mono text-[11px]">
        {TABS.map((t) => (
          <button key={t} onClick={() => setActiveTab(t)} className={`whitespace-nowrap px-3 pb-2 ${activeTab === t ? "border-b-2 border-[#63F28A] text-[#63F28A]" : "text-[#FFFFFF]/50 hover:text-[#FFFFFF]"}`}>{t}</button>
        ))}
      </div>
      <aside className="absolute right-6 top-12 hidden w-56 rounded-[16px] border border-[#FFFFFF]/10 bg-[#07110F] p-4 font-mono text-[11px] leading-5 lg:block">
        <p className="mb-2 text-[#CFF7D8]">Console.log</p>
        {CODE.map((line, i) => (
          <p key={i}><span className="mr-3 text-[#FFFFFF]/30">{i + 1}</span><span className="text-[#FF1F2C]">{line[0]}</span><span className="text-[#63F28A]">{line[1]}</span><span className="text-[#FFFFFF]/70">{line[2]}</span></p>
        ))}
      </aside>
      <nav className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-[#CFF7D8] p-1.5 text-[#041613] shadow-xl">
        <span className="font-ethiack-pixel rounded-full bg-[#041613] px-4 py-2 text-sm text-[#63F28A]">{logo}</span>
        <span className="hidden items-center lg:flex">
          {links.map((l, i) => (
            <a key={l} href="#" className="flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium hover:bg-[#FFFFFF]/60">{l}{i < 3 && <ChevronDown className="h-3.5 w-3.5" />}</a>
          ))}
        </span>
        <a href="#" className="flex items-center gap-2 rounded-full bg-[#041613] py-1.5 pl-4 pr-1.5 text-sm font-semibold text-[#FFFFFF]">{ctaLabel}<span className="grid h-7 w-7 place-items-center rounded-full bg-[#63F28A] text-[#041613]"><Plus className="h-4 w-4" /></span></a>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-9 w-9 place-items-center rounded-full lg:hidden">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
      </nav>
      {open && (
        <div className="absolute bottom-20 left-1/2 w-56 -translate-x-1/2 rounded-[16px] bg-[#CFF7D8] p-3 text-[#041613] lg:hidden">
          {links.map((l) => <a key={l} href="#" className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-[#FFFFFF]/60">{l}</a>)}
        </div>
      )}
    </div>
  );
}
