// Footer — rebuild bersih (clean room) dari section Dwell; teks placeholder, tanpa aset asli.
// Judul serif raksasa biru langit di atas malam olive, tautan mono, jam kota, bar legal.

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export type DwellFooterProps = { heading?: string; links?: string[]; city?: string; legal?: string[] };

const SERIF = "Georgia, 'Times New Roman', serif";

export default function DwellFooter({
  heading = "a new way home",
  links = ["About", "How it works", "Build your home", "For Trades", "Why Dwell", "FAQs", "Instagram", "LinkedIn"],
  city = "MEL AUS",
  legal = ["Cookie preferences", "Privacy Policy", "Terms of service"],
}: DwellFooterProps) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString("en-AU", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Australia/Melbourne" }));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return (
    <footer className="overflow-hidden bg-[#161605] px-5 pb-10 pt-20 text-[#F5F4ED] md:px-12 md:pt-28">
      <div className="mx-auto max-w-[1300px]">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <h2 style={{ fontFamily: SERIF }} className="max-w-[720px] text-6xl lowercase leading-[0.98] tracking-tight text-[#AAD1EE] md:text-8xl">
            {heading}
          </h2>
          <a href="#" className="rounded-full bg-[#373710] px-9 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D1E5F4] transition hover:bg-[#30301A]">
            Build your home
          </a>
        </div>
        <nav className="mt-16 grid grid-cols-2 gap-x-8 gap-y-3 border-t border-[#F5F4ED]/15 pt-10 sm:grid-cols-4">
          {links.map((link) => (
            <a key={link} href="#" className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#DAD9D2] transition hover:text-[#F5F4ED]">
              {link}
              <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
            </a>
          ))}
        </nav>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#5D5D49]">
          <span>
            {city} <span className="text-[#DAD9D2]">{time}</span>
          </span>
          <span>© 2026 Dwell. All rights reserved.</span>
          <span className="flex flex-wrap gap-6">
            {legal.map((item) => (
              <a key={item} href="#" className="transition hover:text-[#F5F4ED]">
                {item}
              </a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
