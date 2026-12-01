import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Check,
  ClipboardCopy,
  Component,
  FileCode2,
  FolderTree,
  LayoutGrid,
  Search,
  X,
} from "lucide-react";
import registry from "../registry.json";
import HeroSimple from "../components/hero/hero-simple";
import NavbarSimple from "../components/navbar/navbar-simple";
import EcommerceCatalog from "../components/catalog/ecommerce-catalog";
import heroSource from "../components/hero/hero-simple.tsx?raw";
import navbarSource from "../components/navbar/navbar-simple.tsx?raw";
import catalogSource from "../components/catalog/ecommerce-catalog.tsx?raw";

type RegistryEntry = {
  id: string;
  name: string;
  category: string;
  description: string;
  path: string;
  palette: string[];
  font: string;
  added: string;
};

const ENTRIES = registry as RegistryEntry[];

const PREVIEW: Record<string, React.ComponentType> = {
  "hero-simple": HeroSimple,
  "navbar-simple": NavbarSimple,
  "ecommerce-catalog": EcommerceCatalog,
};

const SOURCE: Record<string, string> = {
  "hero-simple": heroSource,
  "navbar-simple": navbarSource,
  "ecommerce-catalog": catalogSource,
};

const LAYOUT_BY_ID: Record<string, string> = {
  "hero-simple":
    "Satu kolom terpusat · max-w-3xl · headline → sub-headline → 2 CTA → baris bukti singkat",
  "navbar-simple":
    "Bar horizontal h-16 · logo kiri · tautan tengah · CTA kanan · menu mobile di bawah 768px",
  "ecommerce-catalog":
    "Header + hero → sidebar filter kiri · grid produk 2/3/4 kolom · toolbar sort di atas grid · filter mobile di balik tombol",
};

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function PaletteSwatches({
  palette,
  onCopied,
}: {
  palette: string[];
  onCopied: (text: string) => void;
}) {
  return (
    <div className="flex items-center gap-1.5" aria-label="Palet warna">
      {palette.map((hex) => (
        <button
          key={hex}
          type="button"
          title={`Salin ${hex}`}
          aria-label={`Salin warna ${hex}`}
          className="h-5 w-5 rounded-full border border-black/10 transition hover:scale-110"
          style={{ backgroundColor: hex }}
          onClick={async (e) => {
            e.stopPropagation();
            if (await copyText(hex)) onCopied(hex);
          }}
        />
      ))}
      <span className="ml-1 font-mono text-[11px] text-gray-500">
        {palette[0]}
      </span>
    </div>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const categories = useMemo(
    () => ["Semua", ...Array.from(new Set(ENTRIES.map((e) => e.category))).sort()],
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ENTRIES.filter((entry) => {
      if (category !== "Semua" && entry.category !== category) return false;
      if (!q) return true;
      return [entry.name, entry.description, entry.category, entry.path]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [query, category]);

  const selected = ENTRIES.find((e) => e.id === selectedId) ?? null;
  const SelectedPreview = selected ? PREVIEW[selected.id] : null;

  const flashCopied = (label: string) => {
    setCopied(label);
    window.setTimeout(() => setCopied((c) => (c === label ? null : c)), 1800);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <p className="text-xs font-semibold tracking-[0.18em] text-gray-500 uppercase">
            Katalog komponen
          </p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                UI Component Vault
              </h1>
              <p className="mt-2 max-w-xl text-base leading-relaxed text-gray-600">
                Koleksi komponen React + TypeScript + Tailwind CSS hasil
                bedah desain. Pilih kartu untuk melihat preview, spesifikasi,
                dan menyalin kodenya.
              </p>
            </div>
            <dl className="flex gap-8">
              <div>
                <dt className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-gray-500 uppercase">
                  <Component className="h-3.5 w-3.5" aria-hidden="true" />
                  Komponen
                </dt>
                <dd className="mt-1 text-3xl font-semibold tabular-nums">
                  {ENTRIES.length}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-gray-500 uppercase">
                  <FolderTree className="h-3.5 w-3.5" aria-hidden="true" />
                  Kategori
                </dt>
                <dd className="mt-1 text-3xl font-semibold tabular-nums">
                  {categories.length - 1}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Search + filter */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative block w-full max-w-md">
            <span className="sr-only">Cari komponen</span>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama, kategori, atau path…"
              className="w-full rounded-md border border-gray-300 bg-white py-2.5 pr-3 pl-9 text-sm outline-none placeholder:text-gray-400 focus:border-gray-900"
            />
          </label>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
                  category === cat
                    ? "border-gray-900 bg-gray-900 text-white"
                    : "border-gray-300 bg-white text-gray-700 hover:border-gray-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-sm text-gray-500" aria-live="polite">
          Menampilkan {filtered.length} dari {ENTRIES.length} komponen
          {category !== "Semua" ? ` · kategori ${category}` : ""}
          {query.trim() ? ` · “${query.trim()}”` : ""}
        </p>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="mt-6 rounded-lg border border-dashed border-gray-300 px-6 py-16 text-center">
            <LayoutGrid className="mx-auto h-8 w-8 text-gray-300" aria-hidden="true" />
            <h2 className="mt-4 text-lg font-semibold">Belum ada komponen yang cocok</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-gray-600">
              {ENTRIES.length === 0
                ? "Registry masih kosong. Tambah komponen pertama dengan mengikuti cara di README.md."
                : "Coba kata kunci lain atau pilih kategori “Semua”."}
            </p>
            {ENTRIES.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("Semua");
                }}
                className="mt-6 rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white"
              >
                Reset pencarian
              </button>
            )}
          </div>
        ) : (
          <ul className="mt-6 grid gap-5 sm:grid-cols-2">
            {filtered.map((entry) => {
              const Preview = PREVIEW[entry.id];
              return (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(entry.id)}
                    className="block w-full overflow-hidden rounded-lg border border-gray-200 bg-white text-left transition hover:border-gray-900 focus:outline-2 focus:outline-offset-2 focus:outline-gray-900"
                  >
                    <div className="pointer-events-none h-52 overflow-hidden border-b border-gray-200 bg-gray-50 select-none">
                      {Preview ? (
                        <Preview />
                      ) : (
                        <div className="flex h-full items-center justify-center text-sm text-gray-400">
                          Preview belum terdaftar
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h2 className="text-base font-semibold tracking-tight">
                            {entry.name}
                          </h2>
                          <p className="mt-0.5 text-xs font-medium tracking-wide text-gray-500 uppercase">
                            {entry.category} · Ditambahkan {entry.added}
                          </p>
                        </div>
                        <FileCode2 className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-gray-600">
                        {entry.description}
                      </p>
                      <div className="mt-4 flex items-center justify-between gap-3 border-t border-gray-100 pt-4">
                        <PaletteSwatches
                          palette={entry.palette}
                          onCopied={(hex) => flashCopied(`Warna ${hex} disalin`)}
                        />
                        <code className="truncate font-mono text-[11px] text-gray-500">
                          {entry.path}
                        </code>
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <p className="mt-10 border-t border-gray-200 pt-6 text-sm text-gray-500">
          Cara menambah komponen baru: tambah file di{" "}
          <code className="font-mono text-gray-900">components/&lt;kategori&gt;/</code>,
          tambah satu entri di <code className="font-mono text-gray-900">registry.json</code> —
          dashboard dan tabel README ikut ter-update otomatis. Lihat README.md
          untuk langkah lengkapnya.
        </p>
      </main>

      {/* Detail full-screen */}
      {selected && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-white"
          role="dialog"
          aria-modal="true"
          aria-label={`Detail ${selected.name}`}
        >
          <div className="flex min-h-full w-full flex-col bg-white">
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-gray-200 bg-white px-6 py-5">
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Kembali ke katalog
                </button>
                <p className="mt-2 text-xs font-medium tracking-wide text-gray-500 uppercase">
                  {selected.category} · Ditambahkan {selected.added}
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                  {selected.name}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Tutup detail"
                onClick={() => setSelectedId(null)}
                className="rounded-md border border-gray-200 p-2 hover:border-gray-900"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="border-b border-gray-200">
              {SelectedPreview ? (
                <SelectedPreview />
              ) : (
                <p className="px-6 py-10 text-sm text-gray-500">
                  Preview belum terdaftar untuk komponen ini.
                </p>
              )}
            </div>

            <div className="mx-auto w-full max-w-3xl space-y-6 px-6 py-6">
              <p className="text-sm leading-relaxed text-gray-700">
                {selected.description}
              </p>

              <section>
                <h3 className="text-xs font-semibold tracking-wide text-gray-500 uppercase">
                  Palet warna
                </h3>
                <ul className="mt-3 space-y-2">
                  {selected.palette.map((hex) => (
                    <li key={hex} className="flex items-center gap-3 text-sm">
                      <span
                        className="h-6 w-6 rounded border border-black/10"
                        style={{ backgroundColor: hex }}
                        aria-hidden="true"
                      />
                      <code className="font-mono">{hex}</code>
                      <button
                        type="button"
                        className="text-gray-500 underline underline-offset-2 hover:text-gray-900"
                        onClick={async () => {
                          if (await copyText(hex)) flashCopied(`Warna ${hex} disalin`);
                        }}
                      >
                        Salin
                      </button>
                    </li>
                  ))}
                </ul>
              </section>

              <dl className="grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold tracking-wide text-gray-500 uppercase">
                    Font
                  </dt>
                  <dd className="mt-1">{selected.font}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold tracking-wide text-gray-500 uppercase">
                    Struktur layout
                  </dt>
                  <dd className="mt-1 leading-relaxed">
                    {LAYOUT_BY_ID[selected.id] ?? "Lihat file komponen untuk detail layout."}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-semibold tracking-wide text-gray-500 uppercase">
                    Path file
                  </dt>
                  <dd className="mt-1 font-mono text-[13px]">{selected.path}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={async () => {
                    const source = SOURCE[selected.id];
                    if (source && (await copyText(source)))
                      flashCopied("Kode komponen disalin");
                  }}
                  disabled={!SOURCE[selected.id]}
                  className="inline-flex items-center gap-2 rounded-md bg-gray-900 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-40"
                >
                  <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
                  Salin kode
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (await copyText(selected.path)) flashCopied("Path disalin");
                  }}
                  className="inline-flex items-center gap-2 rounded-md border border-gray-300 px-4 py-2.5 text-sm font-medium hover:border-gray-900"
                >
                  <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
                  Salin path
                </button>
                {copied && (
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-700">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    {copied}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
