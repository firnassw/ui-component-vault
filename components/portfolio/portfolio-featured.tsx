import { ArrowUpRight, CalendarDays, MapPin, Siren } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Portfolio — Featured projects                                       */
/* Rebuild bersih dari wahid-firnas.my.id (tanpa aset asli):            */
/* mockup diganti placeholder beige + ikon lucide.                     */
/* ------------------------------------------------------------------ */

export type FeaturedProject = {
  id: string;
  name: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
  href: string;
};

export type PortfolioFeaturedProps = {
  label?: string;
  heading?: string;
  headingAccent?: string;
  subtitle?: string;
  projects?: FeaturedProject[];
};

const DEFAULT_PROJECTS: FeaturedProject[] = [
  {
    id: "sigap",
    name: "Sigap",
    description:
      "Full-stack disaster information platform with real-time BMKG earthquake monitoring.",
    tags: ["Next.js 16", "React 19", "PostgreSQL"],
    icon: Siren,
    href: "#",
  },
  {
    id: "scc",
    name: "SCC",
    description:
      "Mobile-first academic dashboard with class schedules, deadlines, and LMS attendance.",
    tags: ["React", "TypeScript", "Supabase"],
    icon: CalendarDays,
    href: "#",
  },
  {
    id: "stayo",
    name: "Stayo",
    description:
      "Stay booking web app with searchable listings and secure Midtrans payments.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Midtrans"],
    icon: MapPin,
    href: "#",
  },
];

export default function PortfolioFeatured({
  label = "Design × Code · Selected highlights",
  heading = "Featured",
  headingAccent = "projects.",
  subtitle = "A closer look at projects where UI/UX, structured thinking, and clean frontend engineering come together — built from concept to live experience.",
  projects = DEFAULT_PROJECTS,
}: PortfolioFeaturedProps) {
  return (
    <section className="w-full bg-[#F3F0E7] text-[#121212] [font-family:'Bricolage_Grotesque',system-ui,sans-serif]">
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(16px,3vw,40px)] py-[clamp(48px,8vw,96px)]">
        {/* Header */}
        <p className="font-['JetBrains_Mono',monospace] text-[11px] font-medium uppercase tracking-[0.18em] text-[#3A1FFF]">
          {label}
        </p>
        <h2 className="mt-4 text-[clamp(40px,7vw,80px)] font-bold leading-[0.95] tracking-[-0.02em]">
          {heading}
          <br />
          <span className="text-[#C2390F]">{headingAccent}</span>
        </h2>
        <p className="mt-5 max-w-[560px] text-[15px] leading-relaxed text-[#55524B] sm:text-base">
          {subtitle}
        </p>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const isFirst = index === 0;
            return (
              <article
                key={project.id}
                className={`group flex flex-col ${
                  isFirst ? "md:col-span-2" : ""
                }`}
              >
                {/* Placeholder mockup */}
                <a
                  href={project.href}
                  aria-label={`View ${project.name}`}
                  className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[4px] bg-[#E8E3D6] ring-1 ring-[rgba(18,18,18,0.14)] transition-colors duration-300 group-hover:bg-[#E3DDCC]"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-[0_1px_2px_rgba(18,18,18,0.08)]">
                    <Icon className="h-7 w-7 text-[#3A1FFF]" strokeWidth={1.75} />
                  </span>
                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#121212] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>

                {/* Body */}
                <div className="flex flex-1 flex-col pt-5">
                  <h3 className="text-[22px] font-bold leading-tight tracking-[-0.01em]">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#55524B]">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[rgba(18,18,18,0.14)] px-2.5 py-1 font-['JetBrains_Mono',monospace] text-[11px] text-[#55524B]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.href}
                    className="mt-5 inline-flex items-center gap-1 text-[14px] font-semibold text-[#3A1FFF] underline-offset-4 hover:underline"
                  >
                    View {project.name}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
