// Loopsii Features — clean-room rebuild of "Everything around your work, handled" 1/6–6/6 carousel.

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Mic, Play, Sparkles } from "lucide-react";

export type LoopsiiFeaturesProps = {
  heading?: string;
  initialIndex?: number;
};

const FONT = "Saans, Inter, Helvetica, Arial, sans-serif";
const MONO = "'Geist Mono', ui-monospace, SFMono-Regular, monospace";
const HAND = "Caveat, cursive";

type Feature = { title: string; body: string; points: string[]; accent: string };

const FEATURES: Feature[] = [
  {
    title: "Know where your money stands",
    body: "See what's paid, invoiced, and still unbilled, and how close you are to your income goal.",
    points: ["Paid & outstanding income", "Income goals", "Project profitability", "Unbilled work"],
    accent: "#C4F041",
  },
  {
    title: "Keep clients in the loop",
    body: "Give clients one place to follow progress, review deliverables, and share feedback.",
    points: ["Project progress", "Deliverables & files", "Feedback & approvals", "Shared project updates"],
    accent: "#D0E5F2",
  },
  {
    title: "Know when you can take on more",
    body: "See your projects and availability together, so you can spot overlaps and plan ahead.",
    points: ["Project schedules", "Workload & availability", "Timeline overlaps", "Future capacity"],
    accent: "#E2F298",
  },
  {
    title: "Make sure extra work gets counted",
    body: "Capture change requests as they happen and know what's included in scope, and what should be billed.",
    points: ["Change requests", "Included vs billable work", "Scope history", "Extra work tracking"],
    accent: "#F6D0C7",
  },
  {
    title: "Put your AI to work",
    body: "Connect your AI agent to your workspace. Your meetings, tasks, and hours — readable by the tools you already think with.",
    points: ["Meetings & transcripts", "Tasks, time & clients", "MCP server", "CLI for scripts & agents"],
    accent: "#E8E8E3",
  },
  {
    title: "Talk instead of typing",
    body: "Hold a key and dictate emails, briefs, and prompts in any app on your Mac or PC, minus the ums and uhs.",
    points: ["Works wherever you can type", "Your clients' names, spelled right", "Emails laid out like emails", "Hands-free mode for long dictation"],
    accent: "#C4F041",
  },
];

function Mock({ index }: { index: number }) {
  if (index === 0) {
    const bars = [
      { label: "Paid", value: "$3.80k", w: "76%", bg: "#C4F041" },
      { label: "Invoiced", value: "$2.00k", w: "52%", bg: "#D0E5F2" },
      { label: "Unbilled", value: "$1.30k", w: "34%", bg: "#F6D0C7" },
      { label: "Gap", value: "$1.75k", w: "44%", bg: "#E8E8E3" },
    ];
    return (
      <div>
        <p style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.16em] text-[#73736E]">Month income</p>
        <p className="mt-2 text-[40px] font-semibold leading-none">$7,100 <span className="text-[15px] font-medium text-[#73736E]">· 71% of $10,000 goal</span></p>
        <ul className="mt-6 space-y-3.5">
          {bars.map((b) => (
            <li key={b.label} className="flex items-center gap-3 text-[13px]">
              <span className="w-[72px] shrink-0 text-[#73736E]">{b.label}</span>
              <span className="h-3 flex-1 overflow-hidden rounded-full bg-[#E8E8E3]"><span className="block h-full rounded-full" style={{ width: b.w, background: b.bg }} /></span>
              <strong className="w-[58px] shrink-0 text-right font-semibold">{b.value}</strong>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (index === 1) {
    const cols = [
      { name: "Not Started", bg: "#E8E8E3", cards: ["Kickoff checklist", "Brand assets"] },
      { name: "In Progress", bg: "#D0E5F2", cards: ["Homepage v2"] },
      { name: "Client Approval", bg: "#F6D0C7", cards: ["Pricing page"] },
      { name: "Done", bg: "#E2F298", cards: ["Logo files"] },
    ];
    return (
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {cols.map((col) => (
          <div key={col.name}>
            <p className="inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold" style={{ background: col.bg }}>{col.name}</p>
            <ul className="mt-2.5 space-y-2">
              {col.cards.map((card) => (
                <li key={card} className="rounded-[12px] border border-[#E8E8E3] bg-[#F6F6F4] p-3 text-[13px] font-medium leading-snug">{card}</li>
              ))}
            </ul>
          </div>
        ))}
        <p className="col-span-2 text-[13px] text-[#73736E] sm:col-span-4">Client sees the same board — no status-call needed.</p>
      </div>
    );
  }
  if (index === 2) {
    const rows = [
      { name: "Rebrand · Project 001", left: "4%", width: "52%", bg: "#C4F041" },
      { name: "Landing · Project 002", left: "30%", width: "44%", bg: "#D0E5F2" },
      { name: "App icons", left: "62%", width: "26%", bg: "#F6D0C7" },
    ];
    return (
      <div>
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
          <p className="text-[34px] font-semibold leading-none">≈ 60 <span className="text-[15px] font-medium text-[#73736E]">hrs / mo free</span></p>
          <p className="text-[15px]">Can start <strong className="font-semibold">Sep 8</strong></p>
        </div>
        <ul className="mt-6 space-y-3">
          {rows.map((r) => (
            <li key={r.name}>
              <p className="mb-1.5 flex items-center gap-1.5 text-[13px] font-medium"><Check className="h-3.5 w-3.5 text-[#0F6E57]" strokeWidth={3} /> {r.name}</p>
              <div className="relative h-4 rounded-full bg-[#E8E8E3]">
                <span className="absolute top-0 h-full rounded-full" style={{ left: r.left, width: r.width, background: r.bg }} />
              </div>
            </li>
          ))}
        </ul>
        <div style={{ fontFamily: MONO }} className="mt-3 flex justify-between text-[11px] uppercase tracking-[0.12em] text-[#9E9E96]">
          <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span>
        </div>
      </div>
    );
  }
  if (index === 3) {
    const rows = [
      { text: "One more pass on the homepage?", meta: "via chat · Jul 1", tag: "included", bg: "#E2F298" },
      { text: "Can we add a pricing page?", meta: "comment on design · Jul 2", tag: "billable · $180", bg: "#F6D0C7" },
      { text: "Also add a dark theme", meta: "caught on call · Jul 2", tag: "billable · auto-logged", bg: "#D0E5F2" },
    ];
    return (
      <ul className="space-y-3">
        {rows.map((r) => (
          <li key={r.text} className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[#E8E8E3] bg-[#F6F6F4] px-4 py-3.5">
            <div>
              <p className="text-[15px] font-semibold leading-snug">{r.text}</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[12px] text-[#9E9E96]"><Play className="h-3 w-3" /> {r.meta}</p>
            </div>
            <span className="rounded-full px-2.5 py-1 text-[12px] font-semibold" style={{ background: r.bg }}>{r.tag}</span>
          </li>
        ))}
      </ul>
    );
  }
  if (index === 4) {
    return (
      <div>
        <p className="inline-flex items-center gap-2 rounded-full bg-[#1C1C1A] px-3 py-1.5 text-[12px] font-semibold text-[#F6F6F4]">
          <Sparkles className="h-3.5 w-3.5 text-[#C4F041]" /> AI agent · connected to Loopsii
        </p>
        <p className="mt-5 rounded-[14px] bg-[#E8E8E3] px-4 py-3 text-[15px] font-medium">What did we agree with the client about the pricing page?</p>
        <div style={{ fontFamily: MONO }} className="mt-3 space-y-1 text-[12px] text-[#73736E]">
          <p>loopsii · search →</p>
          <p>loopsii · get_meeting →</p>
        </div>
        <blockquote className="mt-3 rounded-[14px] border-l-4 border-[#C4F041] bg-[#F6F6F4] px-4 py-3 text-[15px] leading-relaxed">
          A three-tier pricing page, no calculator, one screen.
          <span className="mt-1 block text-[12px] text-[#9E9E96]">from transcript · Kickoff call · Jul 2 · play 12:04</span>
        </blockquote>
      </div>
    );
  }
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C4F041] text-[#1C1C1A]"><Mic className="h-6 w-6" strokeWidth={2.3} /></span>
        <p style={{ fontFamily: HAND }} className="text-[26px] font-semibold leading-tight">"Hi Anna, the pricing page is ready for you to review…"</p>
      </div>
      <div className="mt-6 rounded-[14px] border border-[#E8E8E3] bg-[#F6F6F4] p-4">
        <p style={{ fontFamily: MONO }} className="text-[11px] uppercase tracking-[0.14em] text-[#73736E]">Mail · Re: Pricing page</p>
        <p className="mt-2.5 text-[15px] leading-relaxed">
          Hi Anna,<br />
          The pricing page is ready for you to review. Let me know if anything needs changing.<br />
          Thanks, Stas
        </p>
      </div>
    </div>
  );
}

export default function LoopsiiFeatures({
  heading = "Everything around your work, handled",
  initialIndex = 0,
}: LoopsiiFeaturesProps) {
  const [index, setIndex] = useState(Math.min(Math.max(initialIndex, 0), FEATURES.length - 1));
  const feature = FEATURES[index];
  const move = (dir: number) => setIndex((i) => (i + dir + FEATURES.length) % FEATURES.length);

  return (
    <section style={{ fontFamily: FONT }} className="overflow-hidden rounded-[28px] bg-[#FFFFFF] px-6 py-14 text-[#1C1C1A] sm:px-10 sm:py-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="max-w-[620px] text-[clamp(34px,5.5vw,60px)] font-semibold leading-[1.04] tracking-[-0.03em]">{heading}</h2>
        <div className="flex items-center gap-3">
          <p style={{ fontFamily: MONO }} className="text-[15px] font-medium tabular-nums">
            {index + 1}<span className="text-[#9E9E96]">/{FEATURES.length}</span>
          </p>
          <button type="button" onClick={() => move(-1)} aria-label="Previous feature" className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E8E8E3] transition hover:bg-[#E8E8E3]">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Next feature" className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1C1C1A] text-[#C4F041] transition hover:bg-[#0F6E57] hover:text-[#FFFFFF]">
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="mt-6 flex gap-1.5" role="tablist" aria-label="Features">
        {FEATURES.map((f, i) => (
          <button
            key={f.title}
            type="button"
            role="tab"
            aria-selected={index === i}
            aria-label={f.title}
            onClick={() => setIndex(i)}
            className={`h-1.5 flex-1 rounded-full transition ${index === i ? "bg-[#1C1C1A]" : "bg-[#E8E8E3] hover:bg-[#9E9E96]"}`}
          />
        ))}
      </div>

      <div key={feature.title} className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
        <div>
          <span className="inline-block rounded-full px-3 py-1 text-[12px] font-bold" style={{ background: feature.accent }}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-4 text-[clamp(28px,4vw,42px)] font-semibold leading-[1.08] tracking-[-0.025em]">{feature.title}</h3>
          <p className="mt-4 max-w-[440px] text-[17px] leading-relaxed text-[#73736E]">{feature.body}</p>
          <ul className="mt-7 space-y-3">
            {feature.points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-[15px] font-medium">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E2F298] text-[#0F6E57]">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="min-h-[320px] rounded-[22px] border border-[#E8E8E3] bg-[#FFFFFF] p-6 shadow-[0_24px_60px_rgba(28,28,26,0.10)] sm:p-8">
          <Mock index={index} />
        </div>
      </div>

      <p className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-1 text-[16px] text-[#73736E]">
        <strong className="font-semibold text-[#1C1C1A]">Go back to doing the work.</strong>
        Loopsii handles the rest — set it up once, stop rebuilding your process for every new client.
      </p>
    </section>
  );
}
