// Showcase — rebuild bersih (clean room) dari section fitur Slate; teks placeholder, tanpa aset asli.
// Daftar produk di kiri, panel visual berwarna berubah mengikuti tab yang aktif.

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export type SlateShowcaseItem = {
  name: string;
  title: string;
  description: string;
  color: string;
  accent: string;
};

export type SlateShowcaseProps = {
  eyebrow?: string;
  items?: SlateShowcaseItem[];
  ctaLabel?: string;
};

const FONT = "'Outfit', system-ui, sans-serif";

const DEFAULT_ITEMS: SlateShowcaseItem[] = [
  { name: "Brand Hub", title: "Your brand, defined once", description: "Logos, colors, fonts and voice in one place — every asset your team makes pulls from the same source of truth.", color: "#E1FF04", accent: "#0D2E30" },
  { name: "Branded Templates", title: "Templates that can't go off brand", description: "Lock the layout, free the content. Anyone on the team can publish graphics that always look like you.", color: "#14C8FF", accent: "#E1FF04" },
  { name: "Rio AI Editor", title: "Edit video by describing it", description: "Prompt the cut you want and Rio assembles captions, b-roll and branding in seconds.", color: "#0D2E30", accent: "#00B72B" },
  { name: "Podcast Clips", title: "One episode, a week of clips", description: "Auto-detect the best moments and turn long recordings into vertical clips with animated captions.", color: "#E4C3FF", accent: "#FF91FB" },
  { name: "Creation Studio", title: "Design at the speed of social", description: "A canvas built for feeds: resize once, publish everywhere, keep every format on brand.", color: "#FF91FB", accent: "#F8ED34" },
  { name: "Media Hub", title: "Every asset, findable in seconds", description: "Search photos, clips and graphics by what's in them — not by what someone named the file.", color: "#F8ED34", accent: "#14C8FF" },
  { name: "Collaboration", title: "Approve without the thread chaos", description: "Comment, review and sign off in the same place the work is made. No more screenshot approvals.", color: "#00B72B", accent: "#E1FF04" },
];

export default function SlateShowcase({
  eyebrow = "The platform",
  items = DEFAULT_ITEMS,
  ctaLabel = "Discover",
}: SlateShowcaseProps) {
  const [active, setActive] = useState(0);
  const item = items[active];
  const dark = item.color === "#0D2E30";

  return (
    <section style={{ fontFamily: FONT }} className="bg-[#F5F5F4] text-[#0D2E30]">
      <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-24">
        <p className="text-[13px] font-bold uppercase tracking-[0.22em] text-[#00B72B]">{eyebrow}</p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[380px_1fr] lg:gap-14">
          <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {items.map((entry, i) => (
              <li key={entry.name} className="shrink-0 lg:shrink">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  className={`flex w-full items-center justify-between gap-4 whitespace-nowrap rounded-2xl px-5 py-4 text-left text-[17px] font-semibold transition lg:whitespace-normal ${
                    active === i ? "bg-[#0D2E30] text-white" : "bg-white text-[#0D2E30]/70 hover:text-[#0D2E30]"
                  }`}
                >
                  {entry.name}
                  <span
                    aria-hidden
                    className="hidden h-2.5 w-2.5 shrink-0 rounded-full lg:block"
                    style={{ backgroundColor: entry.color === "#0D2E30" ? "#00B72B" : entry.color }}
                  />
                </button>
              </li>
            ))}
          </ul>

          <div
            key={item.name}
            className="relative overflow-hidden rounded-[32px] p-8 transition-colors duration-300 sm:p-12"
            style={{ backgroundColor: item.color, color: dark ? "#F5F5F4" : "#0D2E30" }}
          >
            <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full opacity-60 blur-2xl" style={{ backgroundColor: item.accent }} />
            <div aria-hidden className="absolute bottom-10 right-10 hidden h-36 w-24 rotate-6 rounded-[20px] bg-white/35 backdrop-blur sm:block" />
            <div aria-hidden className="absolute bottom-24 right-32 hidden h-36 w-24 -rotate-3 rounded-[20px] bg-[#0D2E30]/15 sm:block" />

            <div className="relative max-w-[520px]">
              <span className="rounded-full bg-[#0D2E30] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-white">
                {item.name}
              </span>
              <h2 className="mt-6 text-[34px] font-extrabold leading-[1.02] tracking-tight sm:text-[48px]">{item.title}</h2>
              <p className={`mt-4 text-[17px] leading-relaxed ${dark ? "text-white/75" : "text-[#0D2E30]/75"}`}>
                {item.description}
              </p>
              <a
                href="#"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0D2E30] px-7 py-3.5 font-semibold text-white transition hover:gap-3"
              >
                {ctaLabel} {item.name}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
