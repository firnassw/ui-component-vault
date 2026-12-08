import { ArrowUpRight, Mail } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Orange Panda — CTA                                                 */
/* Rebuild bersih dari orangepanda.nl (tanpa aset asli).               */
/* Section kontak putih di tengah: judul 48px "Let's Build Your Next   */
/* Iconic Product", dua baris kecil, tombol hitam "Start a Project",   */
/* dan tautan email. Angka dari evidence terukur (section padding      */
/* 8.75rem desktop / 5rem mobile, gap 5rem / 2.5rem); alamat email     */
/* asli disamarkan di HTML sumber, jadi dipakai placeholder            */
/* hello@orangepanda.nl.                                              */
/* ------------------------------------------------------------------ */

export type OrangePandaCtaProps = {
  /** Judul utama (default "Let's Build Your Next Iconic Product"). */
  title?: string;
  /** Baris kecil pertama (default "Designed to engage visitors."). */
  lineOne?: string;
  /** Baris kecil kedua (default "Crafted to be remembered."). */
  lineTwo?: string;
  /** Label tombol hitam (default "Start a Project"). */
  buttonLabel?: string;
  /** Tautan tombol hitam (default "#contact"). */
  buttonHref?: string;
  /** Alamat email placeholder (default "hello@orangepanda.nl"). */
  email?: string;
};

export default function OrangePandaCta({
  title = "Let's Build Your Next Iconic Product",
  lineOne = "Designed to engage visitors.",
  lineTwo = "Crafted to be remembered.",
  buttonLabel = "Start a Project",
  buttonHref = "#contact",
  email = "hello@orangepanda.nl",
}: OrangePandaCtaProps) {
  return (
    <section
      id="contact"
      className="font-orangepanda overflow-hidden bg-[#FFFFFF] px-5 py-20 text-center text-[#000000] md:py-[8.75rem]"
    >
      <div className="mx-auto flex flex-col items-center gap-10 md:gap-20">
        {/* Blok atas: judul + dua baris kecil */}
        <div className="flex flex-col items-center gap-4 md:gap-6">
          <h2 className="max-w-3xl text-[30px] leading-[1.1] font-bold tracking-[-0.02em] md:text-[48px] md:tracking-[-0.04em]">
            {title}
          </h2>
          <p className="text-xs leading-[1.4] font-medium tracking-[-0.01em] sm:text-sm">
            {lineOne}
          </p>
          <p className="text-xs leading-[1.4] font-medium tracking-[-0.01em] sm:text-sm">
            {lineTwo}
          </p>
        </div>

        {/* Blok bawah: tombol hitam + tautan email */}
        <div className="flex flex-col items-center gap-3.5 md:gap-5">
          <a
            href={buttonHref}
            className="inline-flex items-center gap-2 rounded-[2px] bg-[#000000] px-[0.625rem] py-[0.3125rem] text-sm font-medium text-white transition-colors hover:bg-[#F5F5F5] hover:text-black"
          >
            {buttonLabel}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-60"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {email}
          </a>
        </div>
      </div>
    </section>
  );
}
