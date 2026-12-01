import { useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "Beranda", href: "#" },
  { label: "Fitur", href: "#" },
  { label: "Harga", href: "#" },
  { label: "Tentang", href: "#" },
];

export default function NavbarSimple() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a href="#" className="text-base font-semibold tracking-tight text-gray-900">
          NamaProduk
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigasi utama">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href="#" className="text-sm font-medium text-gray-900">
            Masuk
          </a>
          <a
            href="#"
            className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            Coba gratis
          </a>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md border border-gray-200 p-2 text-gray-900 md:hidden"
          aria-expanded={open}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-gray-200 px-4 py-3 md:hidden" aria-label="Menu mobile">
          <ul className="space-y-1">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="block rounded-md px-2 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#"
                className="mt-2 block rounded-md bg-gray-900 px-3 py-2 text-center text-sm font-medium text-white"
              >
                Coba gratis
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
