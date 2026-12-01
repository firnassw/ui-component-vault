import { useState } from "react";
import { Plus } from "lucide-react";

export type AgatsService = {
  title: string;
  description: string;
  items: string[];
};

/**
 * Data default. Baris pertama memakai deskripsi dan daftar item asli
 * dari situs referensi; dua baris lainnya memakai teks PLACEHOLDER
 * generik yang sengaja dibuat umum — ganti dengan layanan asli.
 */
const DEFAULT_SERVICES: AgatsService[] = [
  {
    title: "Performance & Growth",
    description:
      "We track, measure, and optimize every touchpoint to build durable momentum.",
    items: [
      "Digital advertising strategy",
      "Analytics & reporting",
      "Campaign tracking & optimization",
      "Conversion rate optimization (CRO)",
      "SEO",
      "Email marketing",
      "Web design & development",
    ],
  },
  {
    // PLACEHOLDER — ganti judul, deskripsi, dan item dengan layanan asli.
    title: "Creative Solutions",
    description:
      "Placeholder description — replace with a short sentence about what this service covers and who it is for.",
    items: [
      "Brand identity",
      "Art direction",
      "Motion design",
      "Campaign concepts",
      "Content production",
      "Illustration",
    ],
  },
  {
    // PLACEHOLDER — ganti judul, deskripsi, dan item dengan layanan asli.
    title: "Digital Presence",
    description:
      "Placeholder description — replace with a short sentence about what this service covers and who it is for.",
    items: [
      "Website design",
      "Social media",
      "Content strategy",
      "Community management",
      "Analytics",
      "E-commerce",
    ],
  },
];

type AgatsServicesAccordionProps = {
  /** Daftar layanan; default memakai data di atas. */
  services?: AgatsService[];
};

export default function AgatsServicesAccordion({
  services = DEFAULT_SERVICES,
}: AgatsServicesAccordionProps) {
  // Single-open: hanya satu baris terbuka, default index 0.
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#F3F0EA] px-5 py-16 text-[#1D2B25] sm:px-8 sm:py-24 lg:px-12">
      <p className="text-[11px] font-semibold tracking-[0.25em] text-[#1D2B25]/60 uppercase">
        Services
      </p>

      <div className="mt-10">
        {services.map((service, i) => {
          const open = openIndex === i;
          return (
            <div
              key={service.title}
              className="border-t border-[#1D2B25]/15 last:border-b"
            >
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpenIndex(open ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-6 text-left sm:py-8"
              >
                <span className="font-agats-display text-[clamp(1.6rem,4.5vw,3.25rem)] leading-none tracking-wide uppercase">
                  {service.title}
                </span>
                <Plus
                  className={`h-7 w-7 shrink-0 transition-transform duration-300 sm:h-9 sm:w-9 ${
                    open ? "rotate-45" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {open && (
                <div className="pb-8 sm:pb-10">
                  <p className="max-w-2xl text-base leading-relaxed text-[#1D2B25]/75">
                    {service.description}
                  </p>
                  <ul className="mt-8 grid grid-cols-1 gap-x-8 sm:grid-cols-3">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="border-t border-[#1D2B25]/15 py-3 text-sm font-medium"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
