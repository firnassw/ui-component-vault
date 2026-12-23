// Loopsii FAQ — clean-room rebuild of "Good questions, straight answers" accordion.

import { useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";

export type LoopsiiFaqProps = {
  heading?: string;
  items?: { question: string; answer: string }[];
  initialOpen?: number;
};

const FONT = "Saans, Inter, Helvetica, Arial, sans-serif";
const MONO = "'Geist Mono', ui-monospace, SFMono-Regular, monospace";

export default function LoopsiiFaq({
  heading = "Good questions, straight answers.",
  items = [
    {
      question: "Does Loopsii add a bot to my client calls?",
      answer: "No. The desktop app records on your own computer, so your client sees just you. No mystery guest called “Notetaker” in the corner.",
    },
    {
      question: "Do I need a Mac to use Loopsii?",
      answer: "No. Call and screen recordings, and dictation in other apps, need the desktop app on a Mac or on Windows. Everything else runs in any browser. There's no iOS app today — it's up next on the roadmap, with no date.",
    },
    {
      question: "How much does Loopsii cost?",
      answer: "$12 a month, or $120 a year to save 17%. One plan with everything in it, so there are no tiers to decode. Try it free for 14 days, no card needed.",
    },
    {
      question: "What happens to my call recordings and transcripts?",
      answer: "Transcription runs on your own computer. The transcript syncs to your account so Loopsii can write your notes, and you can stop the audio or video upload in settings. Your meeting content never trains third-party AI models.",
    },
    {
      question: "Can I use Loopsii with my AI agent?",
      answer: "Yes — through the Loopsii connector, any MCP client can read, add and edit your clients, projects, tasks, documents and hours. Anything destructive or client-facing waits until you confirm it in Loopsii.",
    },
    {
      question: "Can I dictate instead of typing?",
      answer: "Yes. In the desktop app, hold the dictation key, speak and let go. Clean, punctuated text lands wherever your cursor is, in any app, with filler words left out. There's a hands-free mode for longer dictation too.",
    },
    {
      question: "Can my studio use Loopsii?",
      answer: "Not as a team yet. Loopsii is built for freelancers — one person today. Teams may come later. Until then, your studio of one is very welcome.",
    },
  ],
  initialOpen = 0,
}: LoopsiiFaqProps) {
  const [open, setOpen] = useState<number | null>(initialOpen);

  return (
    <section style={{ fontFamily: FONT }} className="overflow-hidden rounded-[28px] bg-[#F6F6F4] px-6 py-14 text-[#1C1C1A] sm:px-10 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <p style={{ fontFamily: MONO }} className="inline-flex rounded-full bg-[#D0E5F2] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em]">
            FAQ
          </p>
          <h2 className="mt-6 text-[clamp(34px,5vw,56px)] font-semibold leading-[1.04] tracking-[-0.03em]">{heading}</h2>
          <p className="mt-5 max-w-[360px] text-[16px] leading-relaxed text-[#73736E]">
            Something else on your mind? Ask us directly — a human who ships the product replies.
          </p>
          <button type="button" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#1C1C1A] px-6 py-3 text-[15px] font-semibold text-[#F6F6F4] transition hover:bg-[#0F6E57]">
            Ask a question <ArrowUpRight className="h-4 w-4 text-[#C4F041]" strokeWidth={2.6} />
          </button>
        </div>

        <ul className="divide-y divide-[#E8E8E3] border-y border-[#E8E8E3]">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.question} className={isOpen ? "bg-[#FFFFFF]" : ""}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-4 px-4 py-5 text-left sm:px-6"
                >
                  <span style={{ fontFamily: MONO }} className={`hidden text-[12px] font-medium tabular-nums sm:block ${isOpen ? "text-[#0F6E57]" : "text-[#9E9E96]"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-[17px] font-semibold leading-snug tracking-[-0.01em] sm:text-[19px]">
                    {item.question}
                  </span>
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${isOpen ? "bg-[#C4F041] text-[#1C1C1A]" : "border border-[#E8E8E3] text-[#73736E]"}`}>
                    {isOpen ? <Minus className="h-4.5 w-4.5" strokeWidth={2.6} /> : <Plus className="h-4.5 w-4.5" strokeWidth={2.6} />}
                  </span>
                </button>
                {isOpen && (
                  <p className="max-w-[640px] px-4 pb-6 text-[16px] leading-relaxed text-[#73736E] sm:px-6 sm:pl-[68px]">
                    {item.answer}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
