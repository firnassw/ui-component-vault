import { useState } from "react";
import { ArrowUpRight, Menu, ShoppingBag, User, X } from "lucide-react";

interface VonderNavbarProps { brand?: string; cartCount?: number; ctaLabel?: string; }

const LINKS = ["Eyeglasses", "Sunglasses", "Home", "Technology", "Company", "Prescription", "Retailer", "Support"];

export default function VonderNavbar({ brand = "VONDER", cartCount = 0, ctaLabel = "Shop" }: VonderNavbarProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Eyeglasses");
  return (
    <header style={{ fontFamily: "'Zalando Sans',Helvetica,Arial,sans-serif" }} className="relative bg-[#EFEEE9] text-[#0F0F0F]">
      <div className="mx-auto grid h-[72px] max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-4 md:px-6">
        <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-fit items-center gap-2 text-[12px] font-medium uppercase tracking-[0.18em]">
          {open ? <X size={18} /> : <Menu size={18} />} {open ? "Close" : "Menu"}
        </button>
        <a href="#" style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="text-center text-[28px] leading-none tracking-[0.08em] md:text-[34px]">{brand}</a>
        <nav className="flex items-center justify-end gap-5 text-[13px] md:gap-8">
          <a href="#" className="hidden font-medium underline-offset-4 hover:underline sm:block">{ctaLabel}</a>
          <a href="#" className="hidden items-center gap-1.5 hover:opacity-60 md:flex"><User size={16} /> Account</a>
          <a href="#" className="flex items-center gap-1.5 hover:opacity-60"><ShoppingBag size={16} /> Cart ({cartCount})</a>
        </nav>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-[72px] z-50 border-t border-[#E0E0E0] bg-[#0F0F0F] text-[#EFEEE9]">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-10 md:grid-cols-12 md:px-6 md:py-14">
            <nav className="md:col-span-7">
              {LINKS.map((l, i) => (
                <button key={l} onClick={() => setActive(l)} className={`group flex w-full items-baseline gap-4 border-b border-[#EFEEE9]/15 py-3 text-left ${active === l ? "text-[#EFEEE9]" : "text-[#EFEEE9]/45"}`}>
                  <span className="text-[11px] tracking-[0.16em]">0{i + 1}</span>
                  <span style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="text-[clamp(30px,4.5vw,56px)] leading-none">{l}</span>
                  <ArrowUpRight className="ml-auto opacity-0 transition group-hover:opacity-100" size={24} />
                </button>
              ))}
            </nav>
            <div className="md:col-span-5 md:pl-10">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#EFEEE9]/50">Intelligent Eyewear</p>
              <p style={{ fontFamily: "'GT Canon',Georgia,serif" }} className="mt-4 text-[clamp(26px,3vw,40px)] italic leading-[1.1]">Made for your mind.</p>
              <p className="mt-4 max-w-[360px] text-[15px] leading-[1.6] text-[#EFEEE9]/65">Your frame. Your lenses. Your data. Choose {active.toLowerCase()} to begin.</p>
              <button onClick={() => setOpen(false)} className="mt-8 rounded-full bg-[#EFEEE9] px-6 py-3 text-[12px] font-medium uppercase tracking-[0.14em] text-[#0F0F0F]">Be first to preorder</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
