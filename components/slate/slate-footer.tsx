// Footer — rebuild bersih (clean room) dari footer Slate; teks placeholder, tanpa aset asli.
// Latar forest, lima kolom tautan, logo SLATE besar, bar bawah copyright dan sosial.

import { AtSign, Globe, Play, Share2 } from "lucide-react";

export type SlateFooterColumn = {
  heading: string;
  links: string[];
};

export type SlateFooterProps = {
  brand?: string;
  tagline?: string;
  columns?: SlateFooterColumn[];
  copyright?: string;
};

const FONT = "'Outfit', system-ui, sans-serif";

const DEFAULT_COLUMNS: SlateFooterColumn[] = [
  { heading: "Products", links: ["Rio AI Editor", "Brand Hub", "Branded Templates", "Creation Studio", "Media Hub", "Captions"] },
  { heading: "Solutions", links: ["Vertical Video", "Paid Social Ads", "Podcast Clips", "Real-Time Content", "Social Graphics"] },
  { heading: "Industries", links: ["Sports", "Media & Entertainment", "Retail", "Education", "Agencies"] },
  { heading: "Resources", links: ["Blog", "Guides", "Template Gallery", "Help Center", "Community"] },
  { heading: "Company", links: ["About", "Careers", "Customers", "Pricing", "Contact"] },
];

const SOCIALS = [
  { label: "Social profile", Icon: AtSign },
  { label: "Video channel", Icon: Play },
  { label: "Share", Icon: Share2 },
  { label: "Website", Icon: Globe },
];

export default function SlateFooter({
  brand = "SLATE",
  tagline = "Create more. Edit less. Stay on brand.",
  columns = DEFAULT_COLUMNS,
  copyright = "© 2026 Slate placeholder. All rights reserved.",
}: SlateFooterProps) {
  return (
    <footer style={{ fontFamily: FONT }} className="bg-[#0D2E30] text-[#F5F5F4]">
      <div className="mx-auto max-w-[1280px] px-5 pb-10 pt-16 md:px-8 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[300px_1fr]">
          <div>
            <a href="#" className="flex items-center gap-2.5" aria-label={brand}>
              <svg aria-hidden viewBox="0 0 28 28" className="h-8 w-8">
                <path d="M6 22 14 6h4.4L10.4 22Z" fill="#00B72B" />
                <path d="M13.4 22 21.4 6h4.4L17.8 22Z" fill="#E1FF04" opacity="0.8" />
                <path d="M2 22 6.6 12.8 9 17.6 6.8 22Z" fill="#F5F5F4" />
              </svg>
              <span className="text-[21px] font-extrabold tracking-[0.32em]">{brand}</span>
            </a>
            <p className="mt-5 max-w-[260px] text-[15px] leading-relaxed text-white/60">{tagline}</p>
            <div className="mt-7 flex gap-2.5">
              {SOCIALS.map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-[#00B72B]"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 xl:grid-cols-5">
            {columns.map((column) => (
              <div key={column.heading}>
                <h3 className="text-[13px] font-bold uppercase tracking-[0.2em] text-[#E1FF04]">{column.heading}</h3>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-[15px] text-white/70 transition hover:text-white">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-7 text-[13px] text-white/50">
          <p>{copyright}</p>
          <div className="flex gap-6">
            <a href="#" className="transition hover:text-white">Privacy</a>
            <a href="#" className="transition hover:text-white">Terms</a>
            <a href="#" className="transition hover:text-white">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
