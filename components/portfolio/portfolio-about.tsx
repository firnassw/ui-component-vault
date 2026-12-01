type Belief = {
  /** Short belief title, e.g. "Understand before building". */
  title: string;
  /** One sentence explaining the belief. */
  text: string;
};

type PortfolioAboutProps = {
  /** Intro paragraph under "Who I am". */
  whoIAm?: string;
  /** Story paragraph under "My story". */
  myStory?: string;
  /** Five numbered belief cards. */
  beliefs?: Belief[];
};

const DEFAULT_BELIEFS: Belief[] = [
  {
    title: "Understand before building",
    text: "I believe every good solution starts with understanding the problem.",
  },
  {
    title: "Clarity over complexity",
    text: "I value clear structure over clever decoration.",
  },
  {
    title: "Design for people",
    text: "Interfaces should serve the people using them, not the other way around.",
  },
  {
    title: "Build, then improve",
    text: "Ship a working version, then test and refine it step by step.",
  },
  {
    title: "Learn by doing",
    text: "I learn fastest by building real things and seeing how people use them.",
  },
];

const DEFAULT_TAGS = [
  "UI/UX & Systems",
  "Information Systems",
  "Web Dev & AI",
  "Yogyakarta, Indonesia",
];

/**
 * About section: mono label, big heading, tag chips, two short paragraphs,
 * and five numbered belief cards on a warm paper background.
 */
export default function PortfolioAbout({
  whoIAm = "Hi, I'm Wahid — an Information Systems student from Yogyakarta who cares about turning technology into useful, meaningful solutions.",
  myStory = "I'm currently exploring UI/UX, Web Development, and Business Analysis, while working on different projects to improve my skills and understand what I enjoy most. I like learning by building, experimenting, and improving things step by step.",
  beliefs = DEFAULT_BELIEFS,
}: PortfolioAboutProps) {
  return (
    <section
      className="bg-[#F3F0E7] px-[clamp(16px,3vw,40px)] py-16 font-[Bricolage_Grotesque,system-ui,sans-serif] text-[#121212] sm:py-20"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <p className="font-[JetBrains_Mono,ui-monospace,monospace] text-xs font-medium tracking-[0.18em] text-[#55524B] uppercase">
          Who&rsquo;s behind
        </p>
        <h2
          id="about-heading"
          className="mt-4 text-5xl leading-[0.95] font-bold tracking-tight sm:text-6xl lg:text-7xl"
        >
          About <em className="font-medium italic">me.</em>
        </h2>

        {/* Tag chips */}
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Focus areas">
          {DEFAULT_TAGS.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-[rgba(18,18,18,0.14)] bg-[#E8E3D6] px-4 py-1.5 font-[JetBrains_Mono,ui-monospace,monospace] text-xs font-medium tracking-wide text-[#2B2B2A]"
            >
              {tag}
            </li>
          ))}
        </ul>

        {/* Intro paragraphs */}
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="font-[JetBrains_Mono,ui-monospace,monospace] text-xs font-medium tracking-[0.18em] text-[#8D897E] uppercase">
              Who I am
            </h3>
            <p className="mt-4 text-xl leading-relaxed font-medium text-[#121212] sm:text-2xl sm:leading-relaxed">
              {whoIAm}
            </p>
          </div>
          <div>
            <h3 className="font-[JetBrains_Mono,ui-monospace,monospace] text-xs font-medium tracking-[0.18em] text-[#8D897E] uppercase">
              My story
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[#55524B] sm:text-lg sm:leading-relaxed">
              {myStory}
            </p>
          </div>
        </div>

        {/* Beliefs */}
        <h3 className="mt-16 font-[JetBrains_Mono,ui-monospace,monospace] text-xs font-medium tracking-[0.18em] text-[#8D897E] uppercase">
          What I believe
        </h3>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {beliefs.map((belief, i) => (
            <li
              key={belief.title}
              className="flex flex-col rounded-2xl border border-[rgba(18,18,18,0.14)] bg-[#E8E3D6] p-6 transition-colors hover:border-[#3A1FFF]"
            >
              <span className="font-[JetBrains_Mono,ui-monospace,monospace] text-sm font-semibold text-[#3A1FFF]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h4 className="mt-4 text-xl leading-snug font-bold tracking-tight">
                {belief.title}
              </h4>
              <p className="mt-2 text-base leading-relaxed text-[#55524B]">
                {belief.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
