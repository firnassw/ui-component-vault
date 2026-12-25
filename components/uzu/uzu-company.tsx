import { useState } from "react";
import { Check, Copy, Mail, Phone } from "lucide-react";

interface UzuCompanyProps { email?: string; founded?: string; }

const ROWS = [["Company", "UZU Inc."], ["Founded", "2024"], ["Address", "Nihonbashi Kabutocho, Chuo-ku, Tokyo"], ["Tel", "+81 80-0000-0000"]];

export default function UzuCompany({ email = "contact@example.com", founded = "2024" }: UzuCompanyProps) {
  const [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(email); } catch {} setCopied(true); };
  return (
    <section style={{fontFamily:"'Neue Haas Grotesk Display','Helvetica Neue',Arial,sans-serif"}} className="bg-[#F2F2F2] px-5 py-20 text-[#020305] sm:px-8">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF3C64]">Company</p>
          <h2 style={{fontFamily:"'PP Eiko',Georgia,serif"}} className="mt-5 text-[clamp(52px,7vw,104px)] leading-[0.95]">UZU<br />Inc.</h2>
          <p className="mt-6 text-[13px] uppercase tracking-[0.14em] text-[#6A6A6A]">Since {founded} — Tokyo, Japan</p>
        </div>
        <dl className="lg:col-span-7">
          {ROWS.map(([k, v]) => <div key={k} className="grid gap-2 border-t border-[#020305] py-5 sm:grid-cols-[180px_1fr]">
            <dt className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6A6A6A]">{k}</dt>
            <dd className="flex items-center gap-2 text-[clamp(19px,2.6vw,32px)] font-medium leading-tight">{k === "Tel" && <Phone size={20} className="text-[#FF3C64]" />}{v}</dd>
          </div>)}
          <div className="grid gap-2 border-y border-[#020305] py-5 sm:grid-cols-[180px_1fr]">
            <dt className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6A6A6A]">Mail</dt>
            <dd><button onClick={copy} className="flex items-center gap-3 text-[clamp(19px,2.6vw,32px)] font-medium underline decoration-[#FF3C64] decoration-2 underline-offset-4"><Mail size={20} />{email}{copied ? <Check size={20} className="text-[#FF3C64]" /> : <Copy size={20} />}</button></dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
