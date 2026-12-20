// Statement — rebuild bersih (clean room) dari section pernyataan Slate; teks placeholder, tanpa aset asli.
// Latar forest, kata raksasa bertumpuk dengan aksen warna, paragraf dan CTA di bawah.

import { ArrowRight } from "lucide-react";

export type SlateStatementProps = {
  lines?: { text: string; color?: string }[];
  paragraph?: string;
  ctaLabel?: string;
};

const FONT = "'Outfit', system-ui, sans-serif";

export default function SlateStatement({
  lines = [
    { text: "One home" },
    { text: "for all things", color: "#14C8FF" },
    { text: "social", color: "#E1FF04" },
  ],
  paragraph = "Stop stitching together five tools to make one post. Define your brand once, then create, edit, approve and publish from a single workspace built for social teams.",
  ctaLabel = "Request a demo",
}: SlateStatementProps) {
  return (
    <section style={{ fontFamily: FONT }} className="overflow-hidden bg-[#0D2E30] text-[#F5F5F4]">
      <div className="relative mx-auto max-w-[1280px] px-5 py-20 md:px-8 md:py-32">
        <div aria-hidden className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#00B72B]/25 blur-3xl" />
        <div aria-hidden className="absolute -left-20 bottom-0 h-56 w-56 rounded-full bg-[#14C8FF]/20 blur-3xl" />

        <h2 className="relative text-[52px] font-extrabold leading-[0.95] tracking-tight sm:text-[88px] lg:text-[128px]">
          {lines.map((line) => (
            <span key={line.text} className="block" style={line.color ? { color: line.color } : undefined}>
              {line.text}
            </span>
          ))}
        </h2>

        <div className="relative mt-12 flex flex-wrap items-end justify-between gap-8">
          <p className="max-w-[560px] text-[18px] leading-relaxed text-white/70">{paragraph}</p>
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-full bg-[#E1FF04] px-8 py-4 font-semibold text-[#0D2E30] transition hover:bg-[#00B72B] hover:text-white"
          >
            {ctaLabel}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
