import { Play } from "lucide-react";

type MaguguCampaignBannerProps = {
  /** Label kecil di atas judul, mis. "MAGUGU F.C — WOMENS LEAGUE". */
  eyebrow?: string;
  /** Judul serif kapital sangat besar. */
  title?: string;
  /** Satu kalimat deskripsi kampanye. */
  description?: string;
  /** Label CTA utama (tautan teks bergaris bawah). */
  ctaPrimary?: string;
  /** Label CTA sekunder (tombol dengan ikon Play). */
  ctaSecondary?: string;
};

export default function MaguguCampaignBanner({
  eyebrow = "MAGUGU F.C — WOMENS LEAGUE",
  title = "MEET THE TEAM.",
  description = "With preparations officially underway for the 'CHOMEE CUP' in 2027, MAGUGU FC presents its starting eleven.",
  ctaPrimary = "SHOP THE JERSEY",
  ctaSecondary = "Watch the film",
}: MaguguCampaignBannerProps) {
  return (
    <section className="bg-[#B02608] font-sans text-white">
      <div className="grid grid-cols-1 items-center gap-10 px-6 py-16 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-24">
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase">
            {eyebrow}
          </p>
          <h2 className="font-magugu-display mt-6 text-5xl leading-[0.95] uppercase sm:text-7xl lg:text-8xl">
            {title}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85">
            {description}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-8">
            <a
              href="#"
              className="text-sm font-semibold tracking-[0.18em] uppercase underline underline-offset-4 transition hover:opacity-70"
            >
              {ctaPrimary}
            </a>
            <button
              type="button"
              className="flex items-center gap-3 text-sm font-semibold underline underline-offset-4 transition hover:opacity-70"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              {ctaSecondary}
            </button>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="relative flex aspect-[4/3] items-center justify-center bg-[#5C1306]">
            <span
              className="flex h-14 w-14 items-center justify-center bg-white text-[#B02608]"
              aria-hidden="true"
            >
              <Play className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="absolute bottom-4 left-4 text-[11px] font-semibold tracking-[0.2em] text-white/70 uppercase">
              Campaign film — 2027
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
