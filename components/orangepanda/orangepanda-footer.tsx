import { ArrowUpRight, Mail, MapPin, PawPrint } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Orange Panda — Footer                                              */
/* Rebuild bersih dari orangepanda.nl (tanpa aset asli).               */
/* Footer putih teks hitam: brand (tile logo placeholder +            */
/* "Orange panda"), kolom Follow Us, Location, Contacts, Legal, dan   */
/* For retailers, lalu bar bawah berisi copyright dan credit          */
/* "Site by Orange Panda & Sivuraimo". ASUMSI (tidak terukur di CSS    */
/* yang disajikan): background #FFFFFF, teks #000000, tipografi kolom  */
/* mengikuti skala .text-s/.text-p situs; alamat email asli           */
/* disamarkan di HTML sumber, jadi dipakai placeholder                */
/* hello@orangepanda.nl. Form modal "Tell us your story" dan cookie   */
/* banner sengaja TIDAK dibangun (di luar scope section ini).         */
/* ------------------------------------------------------------------ */

export type OrangePandaFooterProps = {
  /** Nama brand (default "Orange panda"). */
  brandName?: string;
  /** Baris copyright (default "© 2026 Orange Panda. All Rights Reserved"). */
  copyright?: string;
  /** Alamat lokasi (default "Koningin Wilhelminaplein 50, 1062 KS Amsterdam"). */
  address?: string;
  /** Alamat email placeholder (default "hello@orangepanda.nl"). */
  email?: string;
  /** Credit pembuat situs (default "Site by Orange Panda & Sivuraimo"). */
  credit?: string;
  /** Tautan Instagram (default "#"). */
  instagramHref?: string;
  /** Tautan Facebook (default "#"). */
  facebookHref?: string;
  /** Tautan Privacy Policy (default "#"). */
  privacyHref?: string;
  /** Tautan Cookie settings (default "#"). */
  cookieHref?: string;
  /** Tautan Login retailer (default "#"). */
  loginHref?: string;
};

const linkClass =
  "inline-flex items-center gap-2 text-sm leading-[1.4] font-medium tracking-[-0.01em] transition-opacity hover:opacity-60";

export default function OrangePandaFooter({
  brandName = "Orange panda",
  copyright = "© 2026 Orange Panda. All Rights Reserved",
  address = "Koningin Wilhelminaplein 50, 1062 KS Amsterdam",
  email = "hello@orangepanda.nl",
  credit = "Site by Orange Panda & Sivuraimo",
  instagramHref = "#",
  facebookHref = "#",
  privacyHref = "#",
  cookieHref = "#",
  loginHref = "#",
}: OrangePandaFooterProps) {
  return (
    <footer className="font-orangepanda bg-[#FFFFFF] px-5 py-16 text-[#000000] md:px-10 md:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Brand */}
        <div className="flex items-center gap-3 border-b border-black/10 pb-10">
          <span
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[5px] bg-[#F5F5F5] p-2.5"
            aria-hidden="true"
          >
            <PawPrint className="h-8 w-8" />
          </span>
          <span className="text-xl leading-[1.2] font-bold tracking-[-0.02em]">
            {brandName}
          </span>
        </div>

        {/* Kolom-kolom: 2 kolom mobile, 5 kolom desktop */}
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-6 gap-y-10 py-10 md:grid-cols-5"
        >
          <div>
            <h3 className="text-sm leading-[1.2] font-semibold tracking-[-0.01em] uppercase">
              Follow Us
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={instagramHref} className={linkClass}>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  Instagram
                </a>
              </li>
              <li>
                <a href={facebookHref} className={linkClass}>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  Facebook
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm leading-[1.2] font-semibold tracking-[-0.01em] uppercase">
              Location
            </h3>
            <p className="mt-4 flex items-start gap-2 text-sm leading-[1.4] font-medium tracking-[-0.01em]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {address}
            </p>
          </div>

          <div>
            <h3 className="text-sm leading-[1.2] font-semibold tracking-[-0.01em] uppercase">
              Contacts
            </h3>
            <a href={`mailto:${email}`} className={`${linkClass} mt-4`}>
              <Mail className="h-4 w-4" aria-hidden="true" />
              {email}
            </a>
          </div>

          <div>
            <h3 className="text-sm leading-[1.2] font-semibold tracking-[-0.01em] uppercase">
              Legal
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={privacyHref} className={linkClass}>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href={cookieHref} className={linkClass}>
                  Cookie settings
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm leading-[1.2] font-semibold tracking-[-0.01em] uppercase">
              For retailers
            </h3>
            <a href={loginHref} className={`${linkClass} mt-4`}>
              Login
            </a>
          </div>
        </nav>

        {/* Bar bawah: copyright + credit */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-6">
          <p className="text-sm leading-[1.4] font-medium tracking-[-0.01em]">
            {copyright}
          </p>
          <p className="text-sm leading-[1.4] font-medium tracking-[-0.01em]">
            {credit}
          </p>
        </div>
      </div>
    </footer>
  );
}
