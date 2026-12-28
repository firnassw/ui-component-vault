import { useState } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";

interface LightFooterProps { brand?: string; email?: string; }

export default function LightFooter({ brand = "LightOrigins", email = "hello@example.com" }: LightFooterProps) {
  const [lang, setLang] = useState<"En" | "中文">("En");
  return (
    <footer style={{ fontFamily: "'Geist','Helvetica Neue',Arial,sans-serif" }} className="bg-[#151415] px-4 pb-8 pt-16 text-[#E3E2E0] md:px-6 md:pt-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 border-t border-[#596375]/50 pt-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className="text-[11px] uppercase tracking-[0.16em] text-[#B8A5B8]">Say hello</p>
            <a href={`mailto:${email}`} className="mt-3 flex items-center gap-2 text-[clamp(22px,3vw,36px)] font-medium tracking-[-0.02em] hover:text-[#F13426]">
              {email}<ArrowUpRight size={24} />
            </a>
            <a href="mailto:hr@example.com" className="mt-2 flex items-center gap-2 text-[clamp(22px,3vw,36px)] font-medium tracking-[-0.02em] text-[#B8A5B8] hover:text-[#F13426]">
              hr@example.com<ArrowUpRight size={24} />
            </a>
          </div>
          <nav className="grid grid-cols-2 gap-8 md:col-span-4">
            <div>
              <p style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className="text-[11px] uppercase tracking-[0.16em] text-[#B8A5B8]">Explore</p>
              {["Vision", "Research", "Forms", "People"].map((l) => (
                <a key={l} href="#" className="mt-3 block text-[16px] hover:text-[#F13426]">{l}</a>
              ))}
            </div>
            <div>
              <p style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className="text-[11px] uppercase tracking-[0.16em] text-[#B8A5B8]">Company</p>
              {["Careers", "Contact", "Press", "Privacy"].map((l) => (
                <a key={l} href="#" className="mt-3 block text-[16px] hover:text-[#F13426]">{l}</a>
              ))}
            </div>
          </nav>
          <div className="flex flex-col items-start gap-6 md:col-span-3 md:items-end">
            <div style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className="flex items-center gap-2 text-[12px] uppercase tracking-[0.08em]">
              {(["En", "中文"] as const).map((l) => (
                <button key={l} onClick={() => setLang(l)} className={lang === l ? "underline underline-offset-4" : "text-[#B8A5B8] hover:text-[#E3E2E0]"}>{l}</button>
              ))}
            </div>
            <button aria-label="Back to top" className="grid h-12 w-12 place-items-center rounded-full border border-[#596375] transition hover:border-[#F13426] hover:bg-[#F13426]">
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
        <p className="mt-16 select-none text-[clamp(56px,12.5vw,190px)] font-medium leading-[0.9] tracking-[-0.04em]">
          {brand}<span className="text-[#F13426]">.</span>
        </p>
        <div style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#596375]/50 pt-5 text-[11px] uppercase tracking-[0.14em] text-[#B8A5B8]">
          <span>© 2026 {brand}</span>
          <span className="hidden sm:block">x: 820 y: 390</span>
          <span>Website by Studio Placeholder</span>
        </div>
      </div>
    </footer>
  );
}
