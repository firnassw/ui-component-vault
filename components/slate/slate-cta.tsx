// CTA — rebuild bersih (clean room) dari section ajakan Slate; teks placeholder, tanpa aset asli.
// Latar hijau mencolok, headline raksasa forest, tombol pill forest di tengah.

import { ArrowRight } from "lucide-react";

export type SlateCtaProps = {
  headline?: string;
  subtext?: string;
  ctaLabel?: string;
  note?: string;
};

const FONT = "'Outfit', system-ui, sans-serif";

export default function SlateCta({
  headline = "Your next post is just a click away.",
  subtext = "Join 400+ marketing teams creating on-brand social content in minutes — no design bottleneck, no brand drift.",
  ctaLabel = "Start for free",
  note = "No credit card required",
}: SlateCtaProps) {
  return (
    <section
      style={{
        fontFamily: FONT,
        background: "linear-gradient(150deg,#E1FF04 0%,#7BE382 45%,#00B72B 100%)",
      }}
      className="overflow-hidden text-[#0D2E30]"
    >
      <div className="relative mx-auto max-w-[1280px] px-5 py-20 text-center md:px-8 md:py-32">
        <div aria-hidden className="absolute left-[6%] top-12 hidden h-24 w-16 -rotate-6 rounded-[18px] bg-[#14C8FF] lg:block" />
        <div aria-hidden className="absolute right-[7%] top-24 hidden h-24 w-16 rotate-6 rounded-[18px] bg-[#FF91FB] lg:block" />
        <div aria-hidden className="absolute bottom-14 left-[12%] hidden h-14 w-14 rounded-full bg-[#F8ED34] lg:block" />
        <div aria-hidden className="absolute bottom-20 right-[13%] hidden h-14 w-14 rounded-full border-[10px] border-[#0D2E30]/70 lg:block" />

        <h2 className="relative mx-auto max-w-[920px] text-[44px] font-extrabold leading-[0.98] tracking-tight sm:text-[72px] lg:text-[92px]">
          {headline}
        </h2>
        <p className="relative mx-auto mt-6 max-w-[560px] text-[18px] leading-relaxed text-[#0D2E30]/75">{subtext}</p>
        <a
          href="#"
          className="relative mt-10 inline-flex items-center gap-2 rounded-full bg-[#0D2E30] px-10 py-4 text-[17px] font-semibold text-white transition hover:gap-3.5 hover:bg-[#061A1C]"
        >
          {ctaLabel}
          <ArrowRight className="h-5 w-5" />
        </a>
        <p className="relative mt-4 text-[13px] font-medium text-[#0D2E30]/60">{note}</p>
      </div>
    </section>
  );
}
