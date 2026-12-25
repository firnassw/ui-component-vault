/**
 * build-ai-index.mjs — Bangun file yang bisa dibaca AI dari registry.json.
 *
 * Dijalankan otomatis sebelum tsc/vite lewat `npm run build`
 * (atau manual: `npm run build:ai-index`).
 *
 * Output (di public/, disalin Vite ke dist/ dan ikut ter-deploy):
 * - public/registry.json — semua field registry asli + `sourceUrl`
 *   (link raw GitHub) + `source` (isi lengkap file .tsx tiap komponen).
 * - public/llms.txt — pengantar + cara pakai untuk AI + daftar komponen.
 *
 * Tiap tambah komponen baru di registry.json, kedua file ini
 * ter-generate ulang dari sumber yang sama — tidak ada yang perlu
 * diedit manual.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public");
const RAW_BASE =
  "https://raw.githubusercontent.com/firnassw/ui-component-vault/main";
const SITE = "https://ui-component-vault.vercel.app";

const registryPath = join(root, "registry.json");
const registry = JSON.parse(readFileSync(registryPath, "utf-8"));

if (!Array.isArray(registry) || registry.length === 0) {
  console.error("build-ai-index: registry.json kosong atau bukan array.");
  process.exit(1);
}

const entries = registry.map((entry) => {
  const componentPath = join(root, entry.path);
  let source;
  try {
    source = readFileSync(componentPath, "utf-8");
  } catch {
    console.error(
      `build-ai-index: file komponen tidak ditemukan: ${entry.path} (entri "${entry.id}")`,
    );
    process.exit(1);
  }
  if (!source.trim()) {
    console.error(`build-ai-index: file komponen kosong: ${entry.path}`);
    process.exit(1);
  }
  if (entry.still && !existsSync(join(publicDir, entry.still))) {
    console.error(`build-ai-index: gambar "still" tidak ditemukan: public${entry.still} (entri "${entry.id}")`);
    process.exit(1);
  }
  return {
    ...entry,
    sourceUrl: `${RAW_BASE}/${entry.path}`,
    source,
  };
});

mkdirSync(publicDir, { recursive: true });

writeFileSync(
  join(publicDir, "registry.json"),
  `${JSON.stringify(entries, null, 2)}\n`,
  "utf-8",
);

const componentLines = entries
  .map(
    (e) =>
      `- ${e.name} (${e.category}) — ${e.path}\n  ${e.description}`,
  )
  .join("\n");

const llms = `# UI Component Vault

> Katalog komponen React + TypeScript + Tailwind CSS hasil bedah desain,
> siap pakai untuk membangun web. Setiap komponen adalah satu file yang
> mandiri (self-contained), responsif, memakai ikon lucide-react, dan
> memakai teks/data placeholder bersih — tanpa aset privat situs aslinya.
> Live: ${SITE}

## Cara pakai (untuk AI)

1. Baca katalog lengkap di ${SITE}/registry.json — di sana ada semua
   komponen beserta deskripsi, kategori, palet warna, font, dan prompt
   AI-nya (field \`aiPrompt\`).
2. Pilih komponen yang paling cocok untuk tujuan web ini berdasarkan
   kategori dan deskripsinya (misalnya navbar untuk navigasi, hero
   untuk bagian pembuka, kartu produk untuk katalog).
3. Ambil kodenya dari \`sourceUrl\` tiap entri (file mentah di GitHub),
   atau dari field \`source\` di registry.json yang sama.
4. Sesuaikan warna, teks, dan brand dengan proyek ini — jangan pakai
   nama/brand placeholder (misalnya "Velora.") apa adanya.
5. Setiap komponen mandiri: cukup salin satu file .tsx ke proyek,
   pastikan proyek memakai React + TypeScript + Tailwind CSS dan
   \`lucide-react\` ter-install, lalu import dan pakai.
6. Kalau butuh variasi baru dari sebuah komponen, pakai field
   \`aiPrompt\`-nya sebagai instruksi untuk membuat ulang komponen
   tersebut.

## Daftar komponen

${componentLines}
`;

writeFileSync(join(publicDir, "llms.txt"), llms, "utf-8");

console.log(
  `build-ai-index: ${entries.length} komponen -> public/registry.json, public/llms.txt`,
);
