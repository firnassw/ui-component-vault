import { useState } from "react";
import { ArrowDown } from "lucide-react";

interface LightHeroProps { title?: string; subtitle?: string; }

const MARKERS = [
  { label: "x: 230 y: 120", left: "6%", top: "4%" },
  { label: "x: 690 y: 110", left: "56%", top: "2%" },
  { label: "x: 940 y: 61", left: "84%", top: "0%" },
  { label: "x: 820 y: 390", left: "72%", top: "72%" },
];

function Wireframe({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 900 420" fill="none" stroke="#101214" strokeWidth="1" className={className}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <ellipse key={i} cx={450} cy={210} rx={120 + i * 52} ry={52 + i * 26} opacity={0.5 - i * 0.06} />
      ))}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <path key={i} d={`M${90 + i * 40} 330 C ${300 + i * 30} ${120 + i * 14}, ${560 + i * 24} ${300 - i * 18}, ${810 - i * 12} ${90 + i * 26}`} opacity="0.35" />
      ))}
      {[180, 330, 470, 610, 730].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={150 + (i % 3) * 60} r="16" opacity="0.6" />
          <circle cx={x} cy={150 + (i % 3) * 60} r="4" fill="#101214" stroke="none" opacity="0.7" />
        </g>
      ))}
    </svg>
  );
}

export default function LightHero({
  title = "Mind To Matter",
  subtitle = "General embodied intelligence begins with compressing human behavior at scale.",
}: LightHeroProps) {
  const [active, setActive] = useState(0);
  return (
    <section style={{ fontFamily: "'Geist','Helvetica Neue',Arial,sans-serif" }} className="relative overflow-hidden bg-[#E3E2E0] px-4 pb-12 pt-10 text-[#101214] md:px-6">
      <div className="mx-auto max-w-[1440px]">
        <div style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#596375]">
          <span>Embodied intelligence</span>
          <span className="hidden sm:block">General · Physical · Open</span>
          <span className="text-[#F13426]">●</span>
        </div>
        <h1 className="mt-6 text-[clamp(52px,11vw,168px)] font-medium leading-[0.92] tracking-[-0.035em]">
          {title}<span className="text-[#F13426]">.</span>
        </h1>

        <div className="relative mx-auto mt-2 h-[420px] max-w-[1200px] sm:h-[520px] lg:h-[600px]">
          <svg aria-hidden viewBox="0 0 1200 600" preserveAspectRatio="none" fill="none" stroke="#101214" className="absolute inset-0 h-full w-full">
            <path d="M90 90 C 300 420, 700 560, 980 430" strokeDasharray="2 7" strokeWidth="1.5" />
            <path d="M680 60 C 820 200, 900 330, 980 430" strokeDasharray="2 7" strokeWidth="1.5" />
            <path d="M1120 40 C 940 120, 760 320, 700 600" strokeDasharray="2 7" strokeWidth="1.5" />
            <path d="M40 200 V120 A80 80 0 0 1 120 40 H200" strokeWidth="1.5" />
            <path d="M1000 40 H1080 A80 80 0 0 1 1160 120 V200" strokeWidth="1.5" />
            <path d="M40 400 V480 A80 80 0 0 0 120 560 H200" strokeWidth="1.5" />
            <path d="M1000 560 H1080 A80 80 0 0 0 1160 480 V400" strokeWidth="1.5" />
          </svg>
          <Wireframe className="absolute left-1/2 top-1/2 w-[920px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-40" />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative aspect-square w-[46vw] shrink-0 rounded-full bg-[#F13426] sm:w-[380px] lg:w-[440px]">
              <div
                className="absolute inset-[17%] overflow-hidden bg-[#E3E2E0]"
                style={{ clipPath: "polygon(50% 0%,63% 12%,82% 6%,86% 26%,100% 38%,90% 54%,100% 72%,84% 80%,80% 98%,62% 90%,46% 100%,36% 86%,16% 94%,14% 74%,0% 60%,10% 44%,0% 26%,18% 20%,24% 2%,40% 12%)" }}
              >
                <Wireframe className="absolute left-1/2 top-1/2 w-[420px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-60" />
              </div>
            </div>
            <div className="relative -ml-1 aspect-square w-[46vw] shrink-0 rounded-full bg-[#F13426] sm:w-[380px] lg:w-[440px]">
              <div className="absolute bottom-[21%] left-1/2 top-[21%] w-[19%] -translate-x-1/2 overflow-hidden bg-[#E3E2E0]">
                <Wireframe className="absolute left-1/2 top-1/2 w-[420px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-60" />
              </div>
              <div className="absolute left-[21%] right-[21%] top-1/2 h-[19%] -translate-y-1/2 overflow-hidden bg-[#E3E2E0]">
                <Wireframe className="absolute left-1/2 top-1/2 w-[420px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-60" />
              </div>
            </div>
          </div>

          {MARKERS.map((m, i) => (
            <button
              key={m.label}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              style={{ left: m.left, top: m.top, fontFamily: "'Geist Mono',ui-monospace,monospace" }}
              className="absolute z-10 flex items-start gap-2 text-left"
            >
              <span className={`block h-4 w-4 shrink-0 border-2 border-[#FF9F37] transition ${active === i ? "bg-[#FF9F37]/30" : ""}`} />
              <span className={`whitespace-nowrap text-[11px] leading-4 ${active === i ? "bg-[#101214] px-1 text-[#E3E2E0]" : "text-[#101214]"}`}>{m.label}</span>
            </button>
          ))}
        </div>

        <div className="grid gap-6 border-t border-[#C9C3C8] pt-6 md:grid-cols-2">
          <p className="max-w-[560px] text-[clamp(20px,2.4vw,32px)] leading-[1.25] tracking-[-0.02em]">{subtitle}</p>
          <div className="flex flex-col items-start gap-6 md:items-end">
            <p className="max-w-[420px] text-[16px] leading-[1.25] text-[#596375] md:text-right">
              We create intelligent robots that act in the real world.
            </p>
            <span style={{ fontFamily: "'Geist Mono',ui-monospace,monospace" }} className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#596375]">
              <ArrowDown size={14} /> Scroll — {MARKERS[active].label}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
