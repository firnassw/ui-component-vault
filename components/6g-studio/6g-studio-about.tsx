/* ------------------------------------------------------------------ */
/* 6G Studio — About                                                */
/* Rebuild bersih dari 6g-studio.com/about (tanpa aset asli).         */
/* Judul besar Eurostile uppercase, paragraf bio dua kolom, daftar    */
/* 8 layanan bergaris hairline, dan bahasa yang dikuasai.             */
/* ------------------------------------------------------------------ */

export type SixGStudioAboutProps = {
  /** Judul section. */
  heading?: string;
  /** Paragraf bio (default 5 paragraf situs). */
  bio?: string[];
  /** Daftar layanan (default 8 layanan situs). */
  services?: string[];
  /** Bahasa yang dikuasai. */
  languages?: string[];
};

const DEFAULT_BIO = [
  "I’m a French freelance graphic designer based in Seoul, with nearly a decade of experience in the creative industry. My journey started at 14, making Call of Duty thumbnails.",
  "What began as a space for experimentation gradually grew into a career shaped by internet culture, visual storytelling, and a constant curiosity for image-making.",
  "Today, I collaborate with brands and public figures across entertainment, music, and Web3. Working across these different worlds allows me to explore new aesthetics and develop a visual approach tailored to each project.",
  "Combining art direction and graphic design, I create distinctive visual identities and experiences that give ideas their own voice.",
  "Outside of work, I’m passionate about design in all its forms, architecture, fashion, photography, and sport, especially running. I love observing the world around me and trying to understand it.",
];

const DEFAULT_SERVICES = [
  "Visual Identity",
  "Art Direction",
  "Social Media Design",
  "Template Design",
  "YouTube Video Assets",
  "YouTube Thumbnails",
  "Pitch Deck Design",
  "Print Design",
];

export default function SixGStudioAbout({
  heading = "About 6G Studio",
  bio = DEFAULT_BIO,
  services = DEFAULT_SERVICES,
  languages = ["French", "English"],
}: SixGStudioAboutProps) {
  return (
    <section className="w-full bg-[#FFFFFF] text-[#000000]">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-20">
        {/* Label + judul */}
        <p className="text-[8px] leading-none font-medium tracking-[0.2em] text-[#7F7F7F] uppercase">
          About
        </p>
        <h2 className="font-6g-display mt-4 text-[clamp(22px,2.93vw,40px)] leading-[1.075] font-bold tracking-tight uppercase">
          {heading}
        </h2>

        {/* Bio dua kolom */}
        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-5">
            {bio.slice(0, 3).map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "text-base leading-relaxed font-medium"
                    : "text-sm leading-relaxed text-[#555555]"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div className="space-y-5">
            {bio.slice(3).map((paragraph, index) => (
              <p
                key={index}
                className="text-sm leading-relaxed text-[#555555]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Layanan */}
        <div className="mt-16">
          <p className="text-[8px] leading-none font-medium tracking-[0.2em] text-[#7F7F7F] uppercase">
            Services
          </p>
          <ul className="mt-6 grid gap-x-12 sm:grid-cols-2">
            {services.map((service, index) => (
              <li
                key={service}
                className="flex items-baseline justify-between gap-4 border-t border-black/10 py-3 last:border-b sm:[&:nth-last-child(2)]:border-b"
              >
                <span className="text-sm font-medium">{service}</span>
                <span className="text-[10px] leading-none text-[#7F7F7F] tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bahasa */}
        <div className="mt-12 flex flex-wrap items-center gap-3">
          <p className="text-[8px] leading-none font-medium tracking-[0.2em] text-[#7F7F7F] uppercase">
            Languages
          </p>
          {languages.map((language) => (
            <span
              key={language}
              className="rounded-full border border-[#E5E5E5] px-3 py-1.5 text-[10px] leading-none tracking-[0.14em] uppercase"
            >
              {language}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
