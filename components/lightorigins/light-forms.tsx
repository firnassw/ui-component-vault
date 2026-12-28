import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface LightFormsProps { title?: string; }

const FORMS = [
  { name: "Biped & Quadruped", note: "Legs for stairs, fields and uneven ground — balance learned, not programmed.", x: 230, y: 120 },
  { name: "Wheeled", note: "Efficient, quiet bases for homes, hospitals and warehouses that never sleep.", x: 690, y: 110 },
  { name: "Digital", note: "Agents in software first, gathering the behaviour data physical forms inherit.", x: 940, y: 61 },
];

function FormWireframe({ index }: { index: number }) {
  return (
    <svg aria-hidden viewBox="0 0 640 420" fill="none" stroke="#E3E2E0" strokeWidth="1" className="h-full w-full">
      {[0, 1, 2, 3].map((i) => (
        <ellipse key={i} cx={320} cy={210} rx={90 + i * 62} ry={44 + i * 34} opacity={0.45 - i * 0.08} />
      ))}
      <path d="M80 360 H560" strokeDasharray="2 7" opacity="0.6" />
      {index === 0 && (
        <g opacity="0.9">
          <circle cx="320" cy="96" r="34" /><path d="M320 130 V230 M320 160 L238 214 M320 160 L402 214 M320 230 L262 356 M320 230 L378 356" />
          <circle cx="320" cy="180" r="8" fill="#F13426" stroke="none" />
        </g>
      )}
      {index === 1 && (
        <g opacity="0.9">
          <rect x="216" y="120" width="208" height="130" rx="24" /><circle cx="320" cy="96" r="30" />
          <circle cx="256" cy="318" r="42" /><circle cx="384" cy="318" r="42" />
          <circle cx="320" cy="185" r="8" fill="#F13426" stroke="none" />
        </g>
      )}
      {index === 2 && (
        <g opacity="0.9">
          <rect x="196" y="86" width="248" height="248" rx="32" />
          <path d="M196 168 H444 M196 252 H444 M278 86 V334 M362 86 V334" opacity="0.6" />
          <circle cx="320" cy="210" r="10" fill="#F13426" stroke="none" />
        </g>
      )}
    </svg>
  );
}

export default function LightForms({ title = "For All Forms Of Our Future" }: LightFormsProps) {
  const [index, setIndex] = useState(0);
  const form = FORMS[index];
  const move = (d: number) => setIndex((index + d + FORMS.length) % FORMS.length);
  return (
    <section style={{ fontFamily: "'Geist','Helvetica Neue',Arial,sans-serif" }} className="bg-[#151415] px-4 py-20 text-[#E3E2E0] md:px-6 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#B8A5B8]">
          <span>02 / Forms</span><span>{index + 1} of {FORMS.length}</span>
        </div>
        <h2 className="mt-8 max-w-[1000px] text-[clamp(40px,6.5vw,96px)] font-medium leading-[0.98] tracking-[-0.03em]">{title}</h2>
        <div className="relative mt-12 overflow-hidden rounded-3xl border border-[#596375]/50 bg-[#101214]">
          <div className="h-[380px] sm:h-[460px]"><FormWireframe index={index} /></div>
          <span style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className="absolute left-5 top-5 flex items-center gap-2 text-[11px] text-[#E3E2E0]">
            <span className="block h-4 w-4 border-2 border-[#FF9F37]" />x: {form.x} y: {form.y}
          </span>
          <span className="absolute right-5 top-5 h-10 w-10 rounded-full bg-[#F13426]" />
          <div className="grid gap-4 border-t border-[#596375]/50 p-5 sm:grid-cols-[1fr_auto] sm:items-end sm:p-8">
            <div>
              <h3 className="text-[clamp(28px,4vw,52px)] font-medium leading-none tracking-[-0.03em]">{form.name}</h3>
              <p className="mt-3 max-w-[520px] text-[16px] leading-[1.4] text-[#B8A5B8]">{form.note}</p>
            </div>
            <div className="flex items-center gap-3">
              {FORMS.map((f, i) => (
                <button key={f.name} aria-label={f.name} onClick={() => setIndex(i)} className={`h-2 rounded-full transition-all ${i === index ? "w-10 bg-[#F13426]" : "w-2 bg-[#596375]"}`} />
              ))}
              <button aria-label="Previous form" onClick={() => move(-1)} className="ml-2 grid h-12 w-12 place-items-center rounded-full border border-[#596375] transition hover:border-[#E3E2E0] hover:bg-[#E3E2E0] hover:text-[#101214]"><ArrowLeft size={18} /></button>
              <button aria-label="Next form" onClick={() => move(1)} className="grid h-12 w-12 place-items-center rounded-full border border-[#596375] transition hover:border-[#E3E2E0] hover:bg-[#E3E2E0] hover:text-[#101214]"><ArrowRight size={18} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
