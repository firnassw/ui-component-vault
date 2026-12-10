import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

/* ------------------------------------------------------------------ */
/* MentalEdge — Hero                                                  */
/* Rebuild bersih dari thementaledgeteam.com (tanpa aset asli).        */
/* Kartu indigo sticky 230svh dengan lapisan pegunungan parallax      */
/* (placeholder gradien + siluet SVG), eyebrow berputar, judul raksasa */
/* "matters.", lead, dan badge bundar "learn more" yang berputar.      */
/* ------------------------------------------------------------------ */

export type MentalEdgeHeroProps = {
  /** Frasa eyebrow yang berputar (default tiga frasa situs). */
  eyebrowPhrases?: string[];
  /** Judul display (default "matters."). */
  title?: string;
  /** Paragraf intro di bawah kartu. */
  lead?: string;
  /** Label badge "learn more" (default "Learn more"). */
  learnMoreLabel?: string;
  /** Href badge / tombol Learn more (default "#needs"). */
  learnMoreHref?: string;
  /** Daftar link nav bar atas hero. */
  links?: { label: string; href: string }[];
  /** Label CTA "Get in touch" (default "Get in touch"). */
  ctaLabel?: string;
  /** Href CTA (default "#contact"). */
  ctaHref?: string;
};

const DEFAULT_PHRASES = ["what you believe", "what you feel", "what you do"];

const DEFAULT_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "FAQS", href: "#faqs" },
];

/** Badge bundar dengan teks melingkar berputar (spin-badge situs). */
function SpinBadge({
  label,
  href,
  bg = "#ffffff",
  ink = "#3f409e",
  sizeClass = "h-[clamp(100px,9vw,140px)] w-[clamp(100px,9vw,140px)]",
}: {
  label: string;
  href: string;
  bg?: string;
  ink?: string;
  sizeClass?: string;
}) {
  const pathId = useId();
  return (
    <a
      href={href}
      aria-label={label}
      className={`relative grid place-items-center rounded-full shadow-[0_12px_40px_rgba(20,18,50,0.25)] transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.06] ${sizeClass}`}
      style={{ backgroundColor: bg, color: ink }}
    >
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full motion-safe:animate-[spin_18s_linear_infinite]"
        aria-hidden="true"
      >
        <defs>
          <path
            id={pathId}
            d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
            fill="none"
          />
        </defs>
        <text
          className="font-mentaledge-script"
          fontSize="12.5"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="0.7"
          style={{ paintOrder: "stroke" }}
        >
          <textPath href={`#${pathId}`}>
            {`${label.toLowerCase()} · `.repeat(3).trim()}
          </textPath>
        </text>
      </svg>
      <ArrowUpRight
        className="h-[32%] w-[32%] -rotate-45"
        strokeWidth={2.4}
        aria-hidden="true"
      />
    </a>
  );
}

/** Siluet pegunungan placeholder (pengganti art asli situs). */
function Ridge({ d, fill, opacity = 1 }: { d: string; fill: string; opacity?: number }) {
  return (
    <svg
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 h-[46%] w-full"
      aria-hidden="true"
    >
      <path d={d} fill={fill} opacity={opacity} />
    </svg>
  );
}

export default function MentalEdgeHero({
  eyebrowPhrases = DEFAULT_PHRASES,
  title = "matters.",
  lead = "We provide personalized coaching and consulting to help businesses, individuals, leaders, and organizations strengthen how they think, work and grow.",
  learnMoreLabel = "Learn more",
  learnMoreHref = "#needs",
  links = DEFAULT_LINKS,
  ctaLabel = "Get in touch",
  ctaHref = "#contact",
}: MentalEdgeHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [phrase, setPhrase] = useState(0);

  /* Progress scroll 0..1 selama kartu sticky (ikut scroll parent mana pun). */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let parent: Element | null = el.parentElement;
    let scroller: Element | Window = window;
    while (parent) {
      const s = getComputedStyle(parent);
      if (
        (s.overflowY === "auto" || s.overflowY === "scroll") &&
        parent.scrollHeight > parent.clientHeight + 4
      ) {
        scroller = parent;
        break;
      }
      parent = parent.parentElement;
    }
    const update = () => {
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / total));
      setProgress((prev) => (Math.abs(prev - p) < 0.002 ? prev : p));
    };
    update();
    scroller.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      scroller.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  /* Rotasi frasa eyebrow. */
  useEffect(() => {
    if (eyebrowPhrases.length < 2) return;
    const t = window.setInterval(
      () => setPhrase((v) => (v + 1) % eyebrowPhrases.length),
      2800,
    );
    return () => window.clearInterval(t);
  }, [eyebrowPhrases.length]);

  const reveal = Math.min(1, Math.max(0, (progress - 0.45) * 2.2));

  return (
    <section
      ref={sectionRef}
      className="h-[230svh] px-[clamp(12px,2.4vw,28px)]"
      aria-label="MentalEdge hero"
    >
      <div className="sticky top-[clamp(12px,2.4vw,28px)] flex h-[calc(100svh-clamp(12px,2.4vw,28px)*2)] flex-col overflow-hidden rounded-[clamp(20px,2.6vw,36px)] bg-[#3f409e] text-[#ffffff]">
        {/* Lapisan art parallax (placeholder, tanpa gambar asli) */}
        <div
          className="absolute inset-0 overflow-hidden"
          aria-hidden="true"
          style={{ transform: `translate3d(0, ${progress * -13.04}%, 0)` }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#3f409e_0%,#2f2f80_70%,#23214f_100%)]" />
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_40%_28%_at_72%_18%,rgba(247,243,234,0.22),transparent_70%)]"
            style={{ transform: `translate3d(0, ${progress * 24}%, 0)` }}
          />
          <div style={{ transform: `translate3d(0, ${progress * 15}%, 0)` }} className="absolute inset-0">
            <Ridge
              d="M0,180 L120,120 L260,170 L420,90 L560,150 L720,70 L900,160 L1080,100 L1240,170 L1440,110 L1440,320 L0,320 Z"
              fill="#2f2f80"
              opacity={0.9}
            />
          </div>
          <div style={{ transform: `translate3d(0, ${progress * 8}%, 0)` }} className="absolute inset-0">
            <Ridge
              d="M0,230 L180,160 L340,220 L520,140 L700,210 L880,150 L1060,230 L1260,170 L1440,220 L1440,320 L0,320 Z"
              fill="#23214f"
              opacity={0.95}
            />
          </div>
          <div style={{ transform: `translate3d(0, ${progress * 3}%, 0)` }} className="absolute inset-0">
            <Ridge
              d="M0,280 L220,210 L420,270 L640,200 L860,270 L1080,215 L1300,275 L1440,230 L1440,320 L0,320 Z"
              fill="#1d1b3a"
            />
          </div>
        </div>

        {/* Bar atas dalam hero */}
        <div className="relative z-[1] grid grid-cols-[1fr_auto] items-center px-[clamp(20px,3.8vw,56px)] pt-[clamp(18px,2.6vw,30px)] md:grid-cols-[1fr_auto_1fr]">
          <a
            href="#"
            aria-label="MentalEdge — home"
            className="justify-self-start text-[22px] leading-[48px] font-medium tracking-[-0.02em] whitespace-nowrap md:text-[clamp(18px,1.9vw,25px)] md:leading-[clamp(48px,5.2vw,68px)]"
          >
            <span className="font-mentaledge-serif">MentalEdge</span>{" "}
            <span className="font-mentaledge-script inline-block">team</span>
          </a>
          <nav
            className="hidden items-center gap-[clamp(28px,4.4vw,64px)] text-[18px] md:flex"
            aria-label="Primary"
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="inline-block opacity-[0.92] transition-all duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.08] hover:opacity-100"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={ctaHref}
            className="font-mentaledge-script hidden items-center gap-2 rounded-[6px] bg-[#ffffff] px-6 py-[10px] text-[clamp(24px,1.85vw,29px)] leading-none tracking-[-0.04em] text-[#3f409e] transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.06] md:inline-flex md:justify-self-end"
            style={{ WebkitTextStroke: "0.6px currentColor" }}
          >
            {ctaLabel}
            <ArrowUpRight
              className="h-[1.05em] w-[1.05em]"
              aria-hidden="true"
            />
          </a>
          <span className="justify-self-end md:hidden" aria-hidden="true" />
        </div>

        {/* Konten tengah */}
        <div className="relative z-[1] flex flex-1 flex-col items-center justify-center px-[clamp(20px,3.8vw,56px)] pb-[22vh] text-center max-md:pb-[28vh]">
          <p
            className="grid justify-items-center text-[clamp(30px,5.9vw,86px)] leading-none font-light tracking-[0.205em] whitespace-nowrap"
            aria-live="polite"
          >
            {eyebrowPhrases.map((p, i) => (
              <span
                key={p}
                className="col-start-1 row-start-1 -mr-[0.205em] transition-opacity duration-900"
                style={{
                  opacity: i === phrase ? 1 : 0,
                  visibility: i === phrase ? "visible" : "hidden",
                }}
              >
                {p}
              </span>
            ))}
          </p>
          <h1 className="font-mentaledge-serif -mt-[0.13em] text-[clamp(88px,17vw,250px)] leading-[0.8] font-medium tracking-[-0.02em]">
            {title}
          </h1>
        </div>

        {/* Intro bawah + badge */}
        <div
          className="absolute inset-x-0 bottom-[clamp(24px,4vw,48px)] z-[1] flex items-end justify-between gap-8 px-[clamp(20px,3.8vw,56px)] max-md:flex-col max-md:items-start max-md:gap-5"
          style={{
            opacity: reveal,
            transform: `translateY(${(1 - reveal) * 24}px)`,
            pointerEvents: reveal > 0.5 ? "auto" : "none",
          }}
        >
          <p className="max-w-[28em] text-[clamp(18px,1.9vw,27px)] leading-[1.45] font-medium [text-shadow:0_1px_12px_rgba(0,0,0,0.25)]">
            {lead}
          </p>
          <span className="hidden shrink-0 md:block">
            <SpinBadge label={learnMoreLabel} href={learnMoreHref} />
          </span>
          <a
            href={learnMoreHref}
            className="inline-flex items-center gap-2 rounded-[6px] bg-[#ffffff] px-6 py-[14px] text-[15px] font-semibold text-[#3f409e] transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.06] md:hidden"
          >
            {learnMoreLabel}
            <ArrowUpRight className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
