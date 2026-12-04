/* ------------------------------------------------------------------ */
/* Portfolio — What I Do (services + process)                          */
/* Rebuild bersih dari inacionakiti.com (tanpa aset/klien asli).        */
/* Kartu layanan editorial: hanya garis atas 1px, tanpa latar kartu,   */
/* tanpa radius, tanpa bayangan, tanpa efek hover.                     */
/* ------------------------------------------------------------------ */

export type ServiceItem = {
  /** Nomor layanan, mis. "01". */
  number: string;
  /** Judul layanan, mis. "Shopify Plus". */
  title: string;
  /** Deskripsi 1-2 kalimat. */
  description: string;
};

export type ProcessStepItem = {
  /** Nomor langkah, mis. "01". */
  number: string;
  /** Judul langkah, mis. "Discover". */
  title: string;
  /** Satu kalimat penjelasan langkah. */
  description: string;
};

export type PortfolioServicesProcessProps = {
  /** Label kecil di atas judul layanan. */
  label?: string;
  /** Judul besar section layanan. */
  heading?: string;
  /** Daftar layanan (default 6 layanan). */
  services?: ServiceItem[];
  /** Judul sub-bagian proses. */
  processHeading?: string;
  /** Daftar langkah proses (default 6 langkah). */
  steps?: ProcessStepItem[];
};

const DEFAULT_SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Shopify Plus",
    description:
      "Storefronts on Shopify Plus, from theme builds to custom sections and checkout flows.",
  },
  {
    number: "02",
    title: "Frontend",
    description:
      "Accessible, responsive interfaces in React and TypeScript, built to match the design exactly.",
  },
  {
    number: "03",
    title: "Integrations",
    description:
      "Third-party tools, APIs and apps wired into the store so data flows without manual work.",
  },
  {
    number: "04",
    title: "Architecture",
    description:
      "A clear technical plan before code: data models, app boundaries and hosting that scales.",
  },
  {
    number: "05",
    title: "Performance",
    description:
      "Faster pages through lean bundles, image discipline and measured Core Web Vitals.",
  },
  {
    number: "06",
    title: "Design",
    description:
      "Interfaces that stay close to the mock-up: spacing, type and motion, checked at every breakpoint.",
  },
];

const DEFAULT_STEPS: ProcessStepItem[] = [
  {
    number: "01",
    title: "Discover",
    description: "A first call to map goals, audience and what success looks like.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Figma screens turn the brief into layouts, states and edge cases.",
  },
  {
    number: "03",
    title: "Architect",
    description: "The technical plan: stack, data flow and integration points.",
  },
  {
    number: "04",
    title: "Build",
    description: "Design becomes working code, reviewed in staging as it grows.",
  },
  {
    number: "05",
    title: "Launch",
    description: "Final checks, deployment and a smooth handover to the team.",
  },
  {
    number: "06",
    title: "Support",
    description: "Fixes, tweaks and improvements long after go-live.",
  },
];

export default function PortfolioServicesProcess({
  label = "(02) What I Do",
  heading = "From the first mock-up to the last API call.",
  services = DEFAULT_SERVICES,
  processHeading = "From first call to long after launch",
  steps = DEFAULT_STEPS,
}: PortfolioServicesProcessProps) {
  return (
    <section className="w-full bg-[#EDEBE7] text-[#0E0E0E]">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        {/* Label + heading */}
        <p className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#6B6B66] uppercase">
          <span
            className="h-2 w-2 shrink-0 rounded-full bg-[#5B5FE0]"
            aria-hidden="true"
          />
          {label}
        </p>
        <h2 className="mt-4 max-w-3xl text-[clamp(28px,2.8vw,40px)] leading-[1.1] font-medium tracking-[-0.01em]">
          {heading}
        </h2>

        {/* Services grid */}
        <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 sm:gap-y-16 lg:grid-cols-3">
          {services.map((service) => (
            <li
              key={service.number}
              className="border-t border-[#D8D5CF] pt-6"
            >
              <p className="text-sm font-medium text-[#6B6B66] tabular-nums">
                {service.number}
              </p>
              <h3 className="mt-4 text-[clamp(28px,2.5vw,36px)] leading-[1.05] font-medium tracking-[-0.01em]">
                {service.title}
              </h3>
              <p className="mt-3 max-w-md text-base leading-relaxed text-[#6B6B66]">
                {service.description}
              </p>
            </li>
          ))}
        </ul>

        {/* Process */}
        <div className="mt-20 sm:mt-24">
          <h3 className="text-[clamp(24px,2vw,32px)] leading-[1.1] font-medium tracking-[-0.01em]">
            {processHeading}
          </h3>
          <ol className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {steps.map((step) => (
              <li
                key={step.number}
                className="border-t border-[#D8D5CF] pt-5"
              >
                <p className="text-sm font-medium text-[#6B6B66] tabular-nums">
                  {step.number}
                </p>
                <h4 className="mt-3 text-xl leading-tight font-medium">
                  {step.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#6B6B66]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
