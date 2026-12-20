// Solutions — rebuild bersih (clean room) dari daftar solusi Slate; teks placeholder, tanpa aset asli.
// Lima baris list besar; baris aktif/hover berubah warna dengan panah ArrowUpRight.

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export type SlateSolution = {
  name: string;
  description: string;
  color: string;
};

export type SlateSolutionsProps = {
  title?: string;
  solutions?: SlateSolution[];
};

const FONT = "'Outfit', system-ui, sans-serif";

const DEFAULT_SOLUTIONS: SlateSolution[] = [
  { name: "Vertical Video", description: "Reels, Shorts and TikToks cut and captioned in minutes", color: "#14C8FF" },
  { name: "Paid Social Ads", description: "Ad variants that stay on brand at any volume", color: "#E1FF04" },
  { name: "Podcast & Webinar Clips", description: "Long recordings turned into scroll-stopping moments", color: "#E4C3FF" },
  { name: "Real-Time Content", description: "Publish the moment while it is still the moment", color: "#FF91FB" },
  { name: "Branded Social Graphics", description: "Matchday, drop day and every day in between", color: "#F8ED34" },
];

export default function SlateSolutions({
  title = "For every team that makes content",
  solutions = DEFAULT_SOLUTIONS,
}: SlateSolutionsProps) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section style={{ fontFamily: FONT }} className="bg-[#F5F5F4] text-[#0D2E30]">
      <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-24">
        <h2 className="max-w-[760px] text-[36px] font-extrabold leading-[1.05] tracking-tight sm:text-[52px]">{title}</h2>

        <ul className="mt-12 border-t border-[#0D2E30]/12">
          {solutions.map((solution, i) => {
            const isActive = active === i;
            return (
              <li key={solution.name} className="border-b border-[#0D2E30]/12">
                <a
                  href="#"
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  className="group flex items-center gap-5 rounded-[24px] px-4 py-6 transition-colors duration-200 sm:px-6 sm:py-8"
                  style={isActive ? { backgroundColor: solution.color } : undefined}
                >
                  <span className="hidden text-[13px] font-bold tracking-[0.18em] text-[#0D2E30]/45 sm:block">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[26px] font-extrabold tracking-tight sm:text-[40px]">
                      {solution.name}
                    </span>
                    <span className="mt-1 block text-[15px] text-[#0D2E30]/65">{solution.description}</span>
                  </span>
                  <span
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-full transition sm:h-14 sm:w-14 ${
                      isActive ? "bg-[#0D2E30] text-white" : "bg-white text-[#0D2E30] ring-1 ring-[#0D2E30]/12"
                    }`}
                  >
                    <ArrowUpRight className={`h-5 w-5 transition-transform ${isActive ? "rotate-45" : ""}`} />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
