// About — rebuild bersih (clean room) dari section tentang Baseline Studio; testimoni placeholder.
// Section putih: statement besar dengan angka serif, tiga kartu kutipan hairline.

import { ArrowUpRight } from "lucide-react";

export type BaselineTestimonial = { quote: string; name: string; role: string };

export type BaselineAboutProps = {
  label?: string;
  statement?: string;
  statementAccent?: string;
  intro?: string;
  testimonials?: BaselineTestimonial[];
};

const FONT = "'Geist', system-ui, sans-serif";
const SERIF = "'Hedvig Letters Serif', 'Averia Serif Libre', Georgia, serif";
const MONO = "'Geist Mono', ui-monospace, monospace";

export default function BaselineAbout({
  label = "(About the studio)",
  statement = "brands, websites and products shipped — and still shipping.",
  statementAccent = "75+",
  intro = "A compact team of strategists, designers and developers. You work with the people doing the work, in weekly cycles you can actually follow.",
  testimonials = [
    {
      quote: "They said in one sentence what we had been circling for a year. The site finally sounds like us — only clearer.",
      name: "Maya Lindqvist",
      role: "CEO, Northwind Finance",
    },
    {
      quote: "Four weeks, weekly demos, zero surprises. Our board approved the new identity in a single meeting.",
      name: "Daniel Okafor",
      role: "Managing Partner, Atlas Legal",
    },
    {
      quote: "The first agency that argued with us — politely, with evidence. The launch numbers proved them right.",
      name: "Sofia Brandt",
      role: "VP Marketing, Fjord Logistics",
    },
  ],
}: BaselineAboutProps) {
  return (
    <section style={{ fontFamily: FONT }} className="bg-white text-[#040404]">
      <div className="mx-auto max-w-[1440px] border-x border-[#D9D9D9] px-5 py-14 md:px-8 md:py-20">
        <div className="flex items-center justify-between" style={{ fontFamily: MONO }}>
          <span className="text-[10px] uppercase tracking-[0.18em] text-[#6B6B6B]">{label}</span>
          <span className="text-[10px] uppercase tracking-[0.18em] text-[#6B6B6B]">05 / About</span>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-end">
          <h2 className="max-w-[820px] text-[38px] font-medium leading-[1.04] tracking-[-0.02em] sm:text-[56px] lg:text-[68px]">
            <span style={{ fontFamily: SERIF }} className="font-normal">{statementAccent}</span>{" "}
            <span className="text-[#6B6B6B]">{statement}</span>
          </h2>
          <div>
            <p className="max-w-[380px] text-[14px] leading-relaxed text-[#6B6B6B]">{intro}</p>
            <a href="#" className="mt-5 inline-flex items-center gap-1.5 bg-[#040404] px-4 py-2.5 text-[13px] font-medium text-white transition hover:bg-[#131313]">
              More about us
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* tiga kartu testimoni */}
        <div className="mt-14 grid border border-[#D9D9D9] md:grid-cols-3">
          {testimonials.map((item, i) => (
            <figure
              key={item.name}
              className={`flex flex-col px-6 py-7 ${i > 0 ? "border-t border-[#D9D9D9] md:border-l md:border-t-0" : ""} ${i === 1 ? "bg-[#F6F6F6]" : "bg-white"}`}
            >
              <span aria-hidden style={{ fontFamily: SERIF }} className="text-[44px] leading-[0.6] text-[#040404]">“</span>
              <blockquote className="mt-5 text-[16px] leading-relaxed tracking-tight">{item.quote}</blockquote>
              <figcaption className="mt-auto pt-8">
                <span aria-hidden className="mb-3 block h-[10px] w-[22px] bg-[#040404]" />
                <p className="text-[13px] font-semibold">{item.name}</p>
                <p style={{ fontFamily: MONO }} className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#6B6B6B]">
                  {item.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
