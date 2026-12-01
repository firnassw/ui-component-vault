import { ArrowRight, ArrowUpRight } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Portfolio — Latest projects list                                    */
/* Rebuild bersih dari wahid-firnas.my.id (tanpa aset asli).            */
/* ------------------------------------------------------------------ */

export type WorkProject = {
  id: string;
  name: string;
  tags: string[];
  year: string;
  href: string;
};

export type PortfolioWorkGridProps = {
  label?: string;
  heading?: string;
  viewAllLabel?: string;
  viewAllHref?: string;
  projects?: WorkProject[];
};

const DEFAULT_PROJECTS: WorkProject[] = [
  {
    id: "asisten-praktikum",
    name: "Asisten Praktikum",
    tags: ["React", "TypeScript", "FastAPI", "Python", "Tailwind", "Vite"],
    year: "2026",
    href: "#",
  },
  {
    id: "stayo",
    name: "Stayo",
    tags: ["Next.js", "TypeScript", "Tailwind", "Turso", "Midtrans", "Cloudinary"],
    year: "2026",
    href: "#",
  },
  {
    id: "lintasa",
    name: "Lintasa",
    tags: ["Vite", "JavaScript", "CSS3", "GSAP", "Lenis"],
    year: "2026",
    href: "#",
  },
  {
    id: "scc",
    name: "SCC",
    tags: ["React", "TypeScript", "Tailwind", "Supabase", "PostgreSQL", "Vite"],
    year: "2026",
    href: "#",
  },
  {
    id: "sigap",
    name: "Sigap",
    tags: ["TypeScript", "Tailwind", "React", "Leaflet", "Three.js"],
    year: "2026",
    href: "#",
  },
];

export default function PortfolioWorkGrid({
  label = "Recently built",
  heading = "Latest projects.",
  viewAllLabel = "View all projects",
  viewAllHref = "#",
  projects = DEFAULT_PROJECTS,
}: PortfolioWorkGridProps) {
  return (
    <section className="w-full bg-[#F3F0E7] text-[#121212] [font-family:'Bricolage_Grotesque',system-ui,sans-serif]">
      <div className="mx-auto w-full max-w-[1024px] px-[clamp(16px,3vw,40px)] py-[clamp(48px,8vw,96px)]">
        {/* Header */}
        <p className="font-['JetBrains_Mono',monospace] text-[11px] font-medium uppercase tracking-[0.18em] text-[#3A1FFF]">
          {label}
        </p>
        <h2 className="mt-4 text-[clamp(40px,7vw,72px)] font-bold leading-[0.95] tracking-[-0.02em]">
          {heading}
        </h2>

        {/* Rows */}
        <ul className="mt-12 border-t border-[rgba(18,18,18,0.14)]">
          {projects.map((project) => (
            <li key={project.id}>
              <a
                href={project.href}
                className="group flex flex-col gap-3 border-b border-[rgba(18,18,18,0.14)] py-6 transition-colors duration-200 hover:bg-[#E8E3D6] sm:flex-row sm:items-center sm:gap-6 sm:px-4"
              >
                {/* Name */}
                <span className="text-[24px] font-bold leading-tight tracking-[-0.01em] sm:w-[220px] sm:shrink-0 sm:text-[28px]">
                  {project.name}
                </span>

                {/* Tags */}
                <span className="flex flex-1 flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[rgba(18,18,18,0.14)] bg-transparent px-2.5 py-1 font-['JetBrains_Mono',monospace] text-[11px] text-[#55524B]"
                    >
                      {tag}
                    </span>
                  ))}
                </span>

                {/* Year + arrow */}
                <span className="flex items-center gap-3 sm:shrink-0">
                  <span className="font-['JetBrains_Mono',monospace] text-[13px] text-[#8D897E]">
                    {project.year}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-[#121212] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#3A1FFF]" />
                </span>
              </a>
            </li>
          ))}
        </ul>

        {/* View all */}
        <div className="mt-10 flex justify-end">
          <a
            href={viewAllHref}
            className="group inline-flex items-center gap-2 text-[15px] font-semibold text-[#3A1FFF] underline-offset-4 hover:underline"
          >
            {viewAllLabel}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
