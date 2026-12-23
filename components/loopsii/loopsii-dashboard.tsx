// Loopsii Dashboard — clean-room rebuild of "That's why Loopsii exists" app-window mockup.

import { useState } from "react";
import { ArrowRight, Bell, Check, FileUp, LayoutDashboard, MessageSquare, Plus, Receipt, Timer, Users } from "lucide-react";

export type LoopsiiDashboardProps = {
  heading?: string;
  ctaLabel?: string;
  clientName?: string;
};

const FONT = "Saans, Inter, Helvetica, Arial, sans-serif";
const MONO = "'Geist Mono', ui-monospace, SFMono-Regular, monospace";
const HAND = "Caveat, cursive";

const NAV = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Users, label: "Clients" },
  { icon: Timer, label: "Time" },
  { icon: Receipt, label: "Invoices" },
  { icon: MessageSquare, label: "Feedback" },
];

const FEEDBACK = [
  { text: "Client left 2 comments on Homepage v2", meta: "awaiting your reply", tag: "Needs input", bg: "#F6D0C7" },
  { text: "New file uploaded to Kickoff checklist", meta: "2h ago", tag: "Needs input", bg: "#D0E5F2" },
  { text: "Northwind approved the timeline", meta: "5h ago", tag: "Done", bg: "#E2F298" },
];

const INVOICES = [
  { client: "Northwind Studio", id: "#INV-0101", amount: "$1,200", state: "Paid" },
  { client: "Acme Labs", id: "#INV-0104", amount: "$850", state: "Awaiting" },
  { client: "Orbit Agency", id: "#INV-0107", amount: "$640", state: "Overdue" },
];

export default function LoopsiiDashboard({
  heading = "That's why Loopsii exists",
  ctaLabel = "Sign up for free",
  clientName = "Northwind Studio",
}: LoopsiiDashboardProps) {
  const [tab, setTab] = useState("Dashboard");
  const [sent, setSent] = useState(false);

  return (
    <section style={{ fontFamily: FONT }} className="overflow-hidden rounded-[28px] bg-[#1C1C1A] px-6 py-14 text-[#F6F6F4] sm:px-10 sm:py-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p style={{ fontFamily: HAND }} className="-rotate-2 text-[26px] leading-none text-[#C4F041]">one tab, not twenty</p>
          <h2 className="mt-3 max-w-[560px] text-[clamp(36px,5.5vw,64px)] font-semibold leading-[1.02] tracking-[-0.03em]">{heading}</h2>
        </div>
        <button type="button" className="inline-flex items-center gap-2 rounded-full bg-[#C4F041] px-6 py-3.5 text-[15px] font-semibold text-[#1C1C1A] transition hover:bg-[#E2F298]">
          {ctaLabel} <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
        </button>
      </div>

      {/* app window */}
      <div className="mt-12 overflow-hidden rounded-[24px] bg-[#F6F6F4] text-[#1C1C1A] shadow-[0_40px_90px_rgba(28,28,26,0.45)]">
        <div className="flex items-center justify-between gap-3 border-b border-[#E8E8E3] bg-[#FFFFFF] px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1C1C1A] text-[11px] font-bold text-[#C4F041]">ST</span>
            <p className="text-[15px] font-semibold">{tab}</p>
            <span style={{ fontFamily: MONO }} className="hidden rounded-full bg-[#E2F298] px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-[#0F6E57] sm:inline-block">all synced</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E8E3]">
              <Bell className="h-4 w-4" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#0F6E57]" />
            </span>
            <button type="button" className="hidden items-center gap-1.5 rounded-full bg-[#1C1C1A] px-4 py-2 text-[13px] font-semibold text-[#F6F6F4] sm:inline-flex">
              <Timer className="h-4 w-4 text-[#C4F041]" /> Start Timer
            </button>
            <button type="button" className="inline-flex items-center gap-1 rounded-full bg-[#C4F041] px-4 py-2 text-[13px] font-semibold">
              <Plus className="h-4 w-4" strokeWidth={2.6} /> New
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-[196px_1fr]">
          {/* sidebar */}
          <nav aria-label="App" className="flex gap-1 overflow-x-auto border-b border-[#E8E8E3] bg-[#FFFFFF] p-3 lg:flex-col lg:border-b-0 lg:border-r lg:p-4">
            {NAV.map(({ icon: Icon, label }) => (
              <button
                key={label}
                type="button"
                onClick={() => setTab(label)}
                aria-pressed={tab === label}
                className={`inline-flex shrink-0 items-center gap-2.5 rounded-[12px] px-3.5 py-2.5 text-[14px] font-medium transition ${tab === label ? "bg-[#1C1C1A] text-[#C4F041]" : "text-[#73736E] hover:bg-[#E8E8E3] hover:text-[#1C1C1A]"}`}
              >
                <Icon className="h-4.5 w-4.5" strokeWidth={2.2} /> {label}
              </button>
            ))}
            <div className="mt-auto hidden rounded-[16px] bg-[#E2F298] p-4 lg:block">
              <p style={{ fontFamily: MONO }} className="text-[10px] uppercase tracking-[0.14em] text-[#0F6E57]">Effective rate</p>
              <p className="mt-1.5 text-[26px] font-semibold leading-none">$92/hr</p>
              <p className="mt-1.5 text-[12px] leading-snug text-[#73736E]">Hours ÷ money, across every project.</p>
            </div>
          </nav>

          {/* panels */}
          <div className="grid gap-4 p-4 sm:p-6 xl:grid-cols-2">
            <article className="rounded-[18px] border border-[#E8E8E3] bg-[#FFFFFF] p-5">
              <div className="flex items-center justify-between">
                <h3 style={{ fontFamily: MONO }} className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#73736E]">Scope change</h3>
                <span className="rounded-full bg-[#F6D0C7] px-2.5 py-1 text-[11px] font-semibold">billable</span>
              </div>
              <dl className="mt-4 space-y-3 text-[14px]">
                <div><dt className="text-[#9E9E96]">What</dt><dd className="mt-0.5 font-medium">Add a dark theme across all screens</dd></div>
                <div><dt className="text-[#9E9E96]">Why</dt><dd className="mt-0.5 font-medium">Client requested after design review</dd></div>
                <div className="flex gap-8">
                  <div><dt className="text-[#9E9E96]">Cost</dt><dd className="mt-0.5 text-[18px] font-semibold">+$180</dd></div>
                  <div><dt className="text-[#9E9E96]">Timeline</dt><dd className="mt-0.5 text-[18px] font-semibold">+3 days</dd></div>
                  <div><dt className="text-[#9E9E96]">When</dt><dd className="mt-0.5 text-[18px] font-semibold">Jul 2</dd></div>
                </div>
              </dl>
            </article>

            <article className="rounded-[18px] border border-[#E8E8E3] bg-[#FFFFFF] p-5">
              <h3 style={{ fontFamily: MONO }} className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#73736E]">Feedback</h3>
              <ul className="mt-4 space-y-3">
                {FEEDBACK.map((item) => (
                  <li key={item.text} className="flex items-start justify-between gap-3 rounded-[12px] bg-[#F6F6F4] px-3.5 py-3">
                    <div>
                      <p className="text-[14px] font-medium leading-snug">{item.text}</p>
                      <p className="mt-0.5 text-[12px] text-[#9E9E96]">{item.meta}</p>
                    </div>
                    <span className="shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold" style={{ background: item.bg }}>{item.tag}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-[18px] bg-[#1C1C1A] p-5 text-[#F6F6F4]">
              <h3 style={{ fontFamily: MONO }} className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9E9E96]">Money</h3>
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div><p className="text-[12px] text-[#9E9E96]">Paid</p><p className="mt-1 text-[24px] font-semibold text-[#C4F041]">$3,200</p><p className="text-[12px] text-[#9E9E96]">8 invoices</p></div>
                <div><p className="text-[12px] text-[#9E9E96]">Awaiting</p><p className="mt-1 text-[24px] font-semibold">$1,850</p><p className="text-[12px] text-[#9E9E96]">3 pending</p></div>
                <div><p className="text-[12px] text-[#9E9E96]">Overdue</p><p className="mt-1 text-[24px] font-semibold text-[#F6D0C7]">$980</p><p className="text-[12px] text-[#9E9E96]">2 overdue</p></div>
              </div>
              <ul className="mt-5 space-y-2 border-t border-[#F6F6F4]/12 pt-4 text-[13px]">
                {INVOICES.map((inv) => (
                  <li key={inv.id} className="flex items-center justify-between gap-3">
                    <span>{inv.client} <span style={{ fontFamily: MONO }} className="text-[#9E9E96]">{inv.id}</span></span>
                    <span className="font-semibold">{inv.amount} <span className="font-normal text-[#9E9E96]">· {inv.state}</span></span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-[18px] border border-[#E8E8E3] bg-[#FFFFFF] p-5">
              <div className="flex items-center justify-between">
                <h3 style={{ fontFamily: MONO }} className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#73736E]">Invoice draft</h3>
                <span style={{ fontFamily: MONO }} className="text-[11px] text-[#9E9E96]">#0108 · {clientName}</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li className="flex justify-between"><span>Homepage redesign</span><strong className="font-semibold">$1,200</strong></li>
                <li className="flex justify-between"><span>Pricing page</span><strong className="font-semibold">$180</strong></li>
                <li className="flex justify-between"><span>Dark theme add-on</span><strong className="font-semibold">$180</strong></li>
                <li className="flex justify-between border-t border-[#E8E8E3] pt-2.5"><span className="text-[#73736E]">Subtotal</span><strong className="text-[17px] font-semibold">$1,560</strong></li>
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSent(true)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold transition ${sent ? "bg-[#0F6E57] text-[#FFFFFF]" : "bg-[#C4F041] text-[#1C1C1A] hover:bg-[#E2F298]"}`}
                >
                  {sent ? <><Check className="h-4 w-4" strokeWidth={2.8} /> Sent to client</> : "Create + send"}
                </button>
                <button type="button" className="inline-flex items-center gap-2 rounded-full border border-[#E8E8E3] px-4 py-2.5 text-[13px] font-semibold text-[#73736E]">
                  <FileUp className="h-4 w-4" /> Mark as paid
                </button>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
