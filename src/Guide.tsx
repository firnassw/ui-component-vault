import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import SiteShell from "./SiteShell";
import heroSource from "../components/hero/hero-simple.tsx?raw";
import "./guide.css";

const origin = "https://ui-component-vault.vercel.app";
const example = "Buat bagian pembuka untuk Ruang Reka, studio interior di Bandung. Targetnya pemilik rumah pertama. Gunakan bahasa Indonesia yang hangat. Tombol utama “Jadwalkan konsultasi” menuju /kontak dan tombol kedua “Lihat proyek” menuju /proyek.";
const methods = [
  {
    label: "Pakai kode",
    title: "Pertahankan tampilan aslinya",
    body: <>Buka <a href="/library">UI Component</a>, cari <strong>Hero Simple</strong>, lalu pilih <strong>Code → Salin kode</strong>. Tempel kode bersama instruksi di bawah ke chat AI. Untuk contoh ini, tombol salin sudah menyertakan kode lengkap.</>,
    instruction: "Sesuaikan komponen HeroSimple di bawah. Pertahankan susunan elemen, jarak, dan perilaku responsif. Ubah nilai bawaan props sesuai kebutuhan proyek dan ganti kedua href yang masih berisi # dengan tujuan yang diminta.",
    output: "Kembalikan satu file hero-simple.tsx lengkap dengan default export dan tanpa bagian halaman lain.",
  },
  {
    label: "Buat variasi",
    title: "Ubah gaya dari referensi yang sama",
    body: <>Pada detail komponen, buka <strong>AI Prompt → Salin prompt</strong> untuk mengambil spesifikasi desain. Ubah bagian warna, font, atau tata letak yang ingin diganti sebelum mengirimnya. Contoh di bawah sudah memakai palet Agats dari <a href="/styles">Style Library</a>.</>,
    instruction: "Buat komponen HeroSimple dengan React, TypeScript, Tailwind CSS v4 dan lucide-react. Susun label kecil, satu h1, deskripsi dan dua tautan di tengah. Gunakan latar #F3F0EA, teks #1D2B25, tombol utama #0F7A55 dengan teks putih, dan aksen dekoratif #FF9EC4. Susun tombol vertikal di ponsel dan sejajar mulai breakpoint sm.",
    output: "Berikan satu file hero-simple.tsx dengan default export. Jadikan eyebrow, title, subtitle, primaryLabel dan secondaryLabel sebagai props opsional. Jangan tambahkan navbar atau footer.",
  },
  {
    label: "Biarkan AI memilih",
    title: "Temukan komponen lewat indeks Vault",
    body: <>Gunakan cara ini jika AI bisa membaca URL. <a href="/llms.txt">llms.txt</a> berisi petunjuk dan daftar komponen. <a href="/registry.json">registry.json</a> memuat detail, palet, prompt, dan kode. Jika AI gagal membuka file, pilih <strong>Pakai kode</strong>.</>,
    instruction: "Baca " + origin + "/llms.txt lalu cari maksimal tiga komponen yang cocok di " + origin + "/registry.json. Bandingkan berdasarkan kebutuhan proyek, nama, dan deskripsi. Pilih satu dan jelaskan alasannya dalam satu kalimat.",
    output: "Gunakan field source atau buka sourceUrl dari entri terpilih. Sebutkan id dan path yang kamu gunakan, lalu berikan kode TSX lengkap yang sudah disesuaikan. Jika sumber tidak dapat dibaca, minta saya menempelkan kode dari tab Code.",
  },
];

function PromptExample() {
  const [index, setIndex] = useState(0);
  const [brief, setBrief] = useState(example);
  const [status, setStatus] = useState("");
  const method = methods[index];
  const prompt = [brief.trim(), method.instruction, method.output].join("\n\n");
  const content = index === 0 ? prompt + "\n\nKode awal (hero-simple.tsx)\n\n" + heroSource : prompt;

  async function copy() {
    try {
      await navigator.clipboard.writeText(content);
      setStatus("Disalin");
    } catch {
      setStatus("Pilih dan salin teks di bawah secara manual.");
    }
  }

  return (
    <section className="guide-example" aria-labelledby="method-title">
      <div className="guide-options" role="group" aria-label="Cara menggunakan AI">
        {methods.map((item, i) => (
          <button key={item.label} className="vault-tool" aria-pressed={index === i}
            onClick={() => { setIndex(i); setStatus(""); }}>{item.label}</button>
        ))}
      </div>
      <div className="guide-columns">
        <div>
          <h2 id="method-title">{method.title}</h2>
          <p>{method.body}</p>
          <label htmlFor="brief">Kebutuhan proyekmu</label>
          <textarea id="brief" value={brief} rows={6} onChange={e => { setBrief(e.target.value); setStatus(""); }}/>
          <button className="text-sm underline underline-offset-4" onClick={() => { setBrief(example); setStatus(""); }}>Kembalikan contoh</button>
        </div>
        <div className="prompt-sheet">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <strong>Prompt untuk AI</strong>
            <button className="home-cta" onClick={copy} disabled={!brief.trim()}>
              {status === "Disalin" ? <Check size={16}/> : <Copy size={16}/>}
              {status === "Disalin" ? "Disalin" : index === 0 ? "Salin prompt + kode" : "Salin prompt"}
            </button>
          </div>
          <span className="sr-only" role="status">{status}</span>
          {status && status !== "Disalin" && <p>{status}</p>}
          {!brief.trim() ? <p>Isi kebutuhan proyekmu untuk menyiapkan prompt.</p> :
            <pre data-native-scroll tabIndex={0}>{content}</pre>}
        </div>
      </div>
    </section>
  );
}

export default function Guide() {
  return (
    <SiteShell>
      <main className="home-wrap guide">
        <section className="catalog-hero">
          <p className="home-kicker">UI Component Vault</p>
          <h1>Panduan <em>AI</em></h1>
          <p>Pilih cara kerja, ubah contoh proyek, lalu salin prompt ke asisten AI pilihanmu. Teks yang kamu tulis tetap di browser sampai kamu membagikannya.</p>
        </section>
        <PromptExample/>
        <section className="guide-steps">
          <h2>Dari jawaban AI ke halaman web</h2>
          <ol>
            <li>
              <h3>Simpan komponen</h3>
              <p>Dalam proyek React dengan TypeScript dan Tailwind CSS, simpan hasil Hero Simple sebagai <code>src/components/hero-simple.tsx</code>. Jika ada impor dari <code>lucide-react</code> dan paket itu belum terpasang, jalankan <code>npm install lucide-react</code>.</p>
            </li>
            <li>
              <h3>Pasang di halaman</h3>
              <p>Di <code>src/App.tsx</code>, tambahkan impor di atas file dan letakkan elemen di posisi hero dalam JSX yang sudah ada.</p>
              <pre>{'import HeroSimple from "./components/hero-simple";\n\n// Di dalam JSX halaman\n<HeroSimple title="Interior untuk rumah pertama Anda" />'}</pre>
            </li>
            <li>
              <h3>Periksa hasilnya</h3>
              <p>Jalankan proyek dan bandingkan dengan tab Preview di Vault. Uji lebar 390, 768, dan 1440 piksel. Pastikan judul terbaca, kedua tombol bisa diakses dengan Tab, dan tautannya menuju halaman yang tersedia.</p>
            </li>
          </ol>
          <h3>Kalau hasilnya meleset</h3>
          <p>Kirim tangkapan layar dan sebutkan satu masalah yang terlihat. Contoh permintaan lanjutan untuk AI:</p>
          <blockquote>Di lebar 390 piksel, tombol kedua keluar dari layar. Susun kedua tombol secara vertikal di bawah 640 piksel. Pertahankan tampilan desktop, teks, dan tujuan tautan. Tunjukkan hanya baris yang perlu diubah.</blockquote>
          <a className="home-cta" href="/library">UI Component <ArrowUpRight size={17}/></a>
        </section>
      </main>
    </SiteShell>
  );
}
