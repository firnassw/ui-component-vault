import { ArrowRight, Check } from "lucide-react";

type HeroSimpleProps = {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
};

export default function HeroSimple({
  eyebrow = "Contoh komponen",
  title = "Judul utama yang jelas dan langsung ke manfaat",
  subtitle = "Satu kalimat pendukung yang menjelaskan apa yang ditawarkan, untuk siapa, dan kenapa ini penting — tanpa jargon yang tidak dijelaskan.",
  primaryLabel = "Mulai sekarang",
  secondaryLabel = "Pelajari lebih lanjut",
}: HeroSimpleProps) {
  return (
    <section className="bg-white px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold tracking-[0.18em] text-blue-700 uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-gray-900 sm:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
          {subtitle}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-md bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
          >
            {primaryLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#"
            className="inline-flex items-center rounded-md border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-900 hover:border-gray-400"
          >
            {secondaryLabel}
          </a>
        </div>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-600">
          {["Tanpa kartu kredit", "Batal kapan saja", "Dukungan berbahasa Indonesia"].map(
            (item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-blue-700" aria-hidden="true" />
                {item}
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
