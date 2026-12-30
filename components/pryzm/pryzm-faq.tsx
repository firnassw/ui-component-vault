import { useState } from "react";
import { Plus } from "lucide-react";

export interface PryzmFaqProps { headline?: string; eyebrow?: string; }

const QA = [
  { q: "What's free, and what needs Pro?", a: "The whole studio is open to explore with no account needed to start. Free export goes up to Preview size — clean for PNG, watermarked for video. Pro unlocks Small, HD, Full HD, 2K and 4K output, removes the watermark, and adds longer loops at higher frame rates." },
  { q: "Can I use what I make commercially?", a: "Absolutely. Backgrounds and loops you export are yours for personal and commercial projects. You just can't resell them as standalone stock." },
  { q: "Where do my images go?", a: "Rendering happens entirely in your browser, so nothing leaves your device while you design. Saved looks are stored privately in your account — only you can see them, unless you share one." },
  { q: "Can I share a look with a teammate?", a: "Yes. Save it, press Share and turn on Allow remixing: they get a link that opens the look in their editor as a copy of their own. Your original is never touched." },
  { q: "What video formats can I export?", a: "MP4 (H.264), WebM (VP9), and AV1, all as seamless loops. Free video exports are watermarked and at Preview size." },
  { q: "Do I need to install anything?", a: "No. Pryzm runs in the browser with real-time WebGL. Just open the studio and start." },
];

export default function PryzmFaq({ headline = "Good questions, answered.", eyebrow = "FAQ" }: PryzmFaqProps) {
  const [open, setOpen] = useState(0);
  return (
    <section className="w-full bg-[#FAFAFA] text-[#0A0A0A]" style={{ fontFamily: "Inter, Helvetica, Arial, sans-serif" }}>
      <div className="mx-auto grid max-w-[1440px] gap-[48px] px-[16px] py-[80px] md:px-[40px] md:py-[120px] lg:grid-cols-[1fr_1.6fr]">
        <div>
          <p className="mb-[16px] text-[13px] uppercase tracking-[0.2em] text-[#A1A1A1]" style={{ fontFamily: "'Geist Mono', ui-monospace, monospace" }}>{eyebrow}</p>
          <h2 className="text-[clamp(36px,4.4vw,60px)] font-semibold leading-[1.05] tracking-[-0.02em]" style={{ fontFamily: "Poppins, Helvetica, Arial, sans-serif" }}>{headline}</h2>
          <div aria-hidden className="mt-[36px] hidden h-[190px] rounded-[14px] lg:block" style={{ background: "radial-gradient(circle at 60% 36%,#c9a8ff,#5a3a9a 56%,#1c1033)" }} />
          <p className="mt-[12px] hidden text-[12px] text-[#A1A1A1] lg:block" style={{ fontFamily: "'Geist Mono', ui-monospace, monospace" }}>Purple Haze · glass &amp; grain</p>
        </div>
        <div>
          {QA.map((item, i) => (
            <div key={item.q} className="border-b border-[#E5E5E5]">
              <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}
                className="flex w-full items-center justify-between gap-[20px] py-[24px] text-left">
                <span className="text-[19px] font-medium md:text-[21px]">{item.q}</span>
                <span className={"flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border transition " + (open === i ? "rotate-45 border-[#0A0A0A] bg-[#0A0A0A] text-[#FAFAFA]" : "border-[#E5E5E5]")}>
                  <Plus size={16} />
                </span>
              </button>
              {open === i && <p className="max-w-[720px] pb-[26px] text-[16px] leading-[1.65] text-[#525252]">{item.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
