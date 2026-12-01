export type ProcessStep = {
  /** Nomor langkah, mis. "01". */
  number: string;
  /** Judul langkah, mis. "Understand". */
  title: string;
  /** Satu kalimat penjelasan langkah. */
  description: string;
};

const DEFAULT_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Understand",
    description:
      "Every good solution starts with understanding the problem and the people behind it.",
  },
  {
    number: "02",
    title: "Define",
    description:
      "Turning insights and ideas into clear requirements and meaningful direction.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Shaping ideas into intuitive interfaces and thoughtful user experiences.",
  },
  {
    number: "04",
    title: "Build",
    description:
      "Bringing concepts to life through functional and accessible code.",
  },
  {
    number: "05",
    title: "Improve",
    description:
      "Testing, refining, and making every detail work better.",
  },
];

type PortfolioProcessProps = {
  /** Label mono kecil di atas judul. */
  label?: string;
  /** Judul besar section. */
  heading?: string;
  /** Daftar langkah proses (default 5 langkah). */
  steps?: ProcessStep[];
};

const DISPLAY_FONT = "'Bricolage Grotesque', system-ui, sans-serif";
const MONO_FONT = "'JetBrains Mono', ui-monospace, monospace";

/**
 * Section "The process" — daftar 5 langkah bernomor dengan garis hairline.
 * Latar paper #F3F0E7, tinta #121212, aksen biru #3A1FFF pada nomor aktif.
 */
export default function PortfolioProcess({
  label = "From idea to launch",
  heading = "The process.",
  steps = DEFAULT_STEPS,
}: PortfolioProcessProps) {
  return (
    <section
      className="w-full bg-[#F3F0E7] text-[#121212]"
      style={{ fontFamily: DISPLAY_FONT, padding: "clamp(16px,3vw,40px)" }}
    >
      <header className="mb-10 sm:mb-14">
        <p
          className="text-[11px] font-medium tracking-[0.18em] text-[#55524B] uppercase sm:text-xs"
          style={{ fontFamily: MONO_FONT }}
        >
          {label}
        </p>
        <h2 className="mt-4 text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.95] font-bold tracking-tight">
          {heading}
        </h2>
      </header>

      <ol className="w-full">
        {steps.map((step, index) => (
          <li
            key={step.number}
            className="flex items-start gap-5 border-t border-[rgba(18,18,18,0.14)] py-6 last:border-b sm:gap-10 sm:py-8"
          >
            <span
              className="shrink-0 text-sm font-medium text-[#3A1FFF] tabular-nums sm:text-base"
              style={{ fontFamily: MONO_FONT }}
              aria-hidden="true"
            >
              {step.number}
            </span>
            <div className="min-w-0">
              <h3 className="text-xl leading-tight font-bold sm:text-3xl">
                {step.title}
                <span className="text-[#FF5B2E]" aria-hidden="true">
                  .
                </span>
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#55524B] sm:text-base">
                {step.description}
              </p>
            </div>
            <span
              className="ml-auto hidden shrink-0 text-xs text-[#8D897E] tabular-nums sm:block"
              style={{ fontFamily: MONO_FONT }}
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(steps.length).padStart(2, "0")}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
