import { ArrowLeft, ArrowRight, CalendarDays, LayoutDashboard } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Portfolio — Single project case study                               */
/* Rebuild bersih dari wahid-firnas.my.id (tanpa aset asli):            */
/* galeri diganti placeholder beige + ikon lucide.                     */
/* ------------------------------------------------------------------ */

export type PortfolioProjectDetailProps = {
  title?: string;
  year?: string;
  role?: string;
  stack?: string[];
  description?: string;
  nextName?: string;
  nextHref?: string;
  backLabel?: string;
  backHref?: string;
};

export default function PortfolioProjectDetail({
  title = "Student Command Center",
  year = "2026",
  role = "UI/UX & Frontend",
  stack = ["React", "TypeScript", "Tailwind CSS", "Supabase"],
  description = "A mobile-first academic dashboard that consolidates class schedules, assignment deadlines, course materials, and LMS attendance into one clear daily view.",
  nextName = "Stayo",
  nextHref = "#",
  backLabel = "All projects",
  backHref = "#",
}: PortfolioProjectDetailProps) {
  return (
    <article className="w-full bg-[#F3F0E7] text-[#121212] [font-family:'Bricolage_Grotesque',system-ui,sans-serif]">
      <div className="mx-auto w-full max-w-[1024px] px-[clamp(16px,3vw,40px)] py-[clamp(48px,8vw,96px)]">
        {/* Back link */}
        <a
          href={backHref}
          className="group inline-flex items-center gap-2 text-[14px] font-semibold text-[#55524B] transition-colors hover:text-[#3A1FFF]"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
          {backLabel}
        </a>

        {/* Title */}
        <h1 className="mt-8 text-[clamp(40px,8vw,88px)] font-bold leading-[0.95] tracking-[-0.02em]">
          {title}
        </h1>

        {/* Meta row */}
        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-['JetBrains_Mono',monospace] text-[12px] uppercase tracking-[0.12em] text-[#55524B]">
          <span>
            Year <span className="text-[#121212]">{year}</span>
          </span>
          <span aria-hidden="true" className="text-[#8D897E]">
            ·
          </span>
          <span>
            Role <span className="text-[#121212]">{role}</span>
          </span>
          <span aria-hidden="true" className="text-[#8D897E]">
            ·
          </span>
          <span>
            Stack <span className="text-[#121212]">{stack.join(", ")}</span>
          </span>
        </div>

        {/* Description */}
        <p className="mt-8 max-w-[640px] text-[17px] leading-relaxed text-[#55524B] sm:text-lg">
          {description}
        </p>

        {/* Gallery */}
        <div className="mt-12 space-y-8">
          <figure>
            <div className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[4px] bg-[#E8E3D6] ring-1 ring-[rgba(18,18,18,0.14)]">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-[0_1px_2px_rgba(18,18,18,0.08)]">
                <LayoutDashboard className="h-7 w-7 text-[#3A1FFF]" strokeWidth={1.75} />
              </span>
            </div>
            <figcaption className="mt-3 font-['JetBrains_Mono',monospace] text-[11px] uppercase tracking-[0.18em] text-[#8D897E]">
              Dashboard overview
            </figcaption>
          </figure>

          <figure>
            <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[4px] bg-[#E8E3D6] ring-1 ring-[rgba(18,18,18,0.14)]">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-[0_1px_2px_rgba(18,18,18,0.08)]">
                <CalendarDays className="h-7 w-7 text-[#3A1FFF]" strokeWidth={1.75} />
              </span>
            </div>
            <figcaption className="mt-3 font-['JetBrains_Mono',monospace] text-[11px] uppercase tracking-[0.18em] text-[#8D897E]">
              Schedule view
            </figcaption>
          </figure>
        </div>

        {/* Next project */}
        <div className="mt-16 border-t border-[rgba(18,18,18,0.14)] pt-8">
          <a
            href={nextHref}
            className="group flex items-center justify-between gap-4"
          >
            <span>
              <span className="block font-['JetBrains_Mono',monospace] text-[11px] uppercase tracking-[0.18em] text-[#8D897E]">
                Next project
              </span>
              <span className="mt-2 block text-[clamp(28px,5vw,48px)] font-bold leading-none tracking-[-0.02em] transition-colors group-hover:text-[#3A1FFF]">
                {nextName}
              </span>
            </span>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[rgba(18,18,18,0.14)] transition-colors group-hover:border-[#3A1FFF] group-hover:bg-[#3A1FFF] group-hover:text-white">
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}
