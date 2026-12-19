import { useState } from "react";
import { ArrowRight, Pipette } from "lucide-react";
import SiteShell from "./SiteShell";

const services = [
  { color: "#d9f24f", name: "UI Component", href: "/library", action: "Lihat komponen" },
  { color: "#ff7952", name: "Style Library", href: "/styles", action: "Jelajahi gaya" },
  { color: "#b6afff", name: "Panduan AI", href: "/panduan-ai", action: "Baca panduan" },
];

function ServiceArt({ href }: { href: string }) {
  return (
    <svg viewBox="0 0 300 174" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {href === "/library" && <>
        <rect x="26" y="16" width="246" height="144" rx="10" fill="currentColor"/>
        <rect x="20" y="10" width="246" height="144" rx="10" fill="#faf9f2"/>
        <path d="M20 37h246M36 24h1m9 0h1m9 0h1m132 0h59" strokeWidth="3"/>
        <rect x="35" y="52" width="94" height="12" rx="2" fill="currentColor"/>
        <path d="M35 79h100M35 88h70"/>
        <rect x="35" y="106" width="72" height="28" rx="14" fill="#d9f24f"/>
        <path d="M52 120h38m-6-6 6 6-6 6"/>
        <rect x="157" y="51" width="94" height="83" rx="5" fill="#b6afff"/>
        <circle cx="204" cy="92" r="27" fill="#ff7952"/>
        <path d="m219 103 43 21-18 5 10 20-10 5-10-21-12 14z" fill="#fff"/>
      </>}
      {href === "/styles" && <>
        <rect x="18" y="16" width="145" height="142" rx="8" fill="#faf9f2"/>
        <text x="29" y="103" fill="currentColor" stroke="none" fontFamily="Georgia, serif" fontSize="95">Aa</text>
        <path d="M32 119h112M32 130h77"/>
        {["#b6afff","#d9f24f","#151613"].map((color,i) => (
          <g key={color} transform={"rotate(" + (i*26-25) + " 201 137)"}>
            <rect x="176" y="9" width="50" height="151" rx="7" fill="#faf9f2"/>
            <rect x="176" y="9" width="50" height="105" rx="7" fill={color}/>
            <circle cx="201" cy="137" r="6" fill="#ff7952"/>
          </g>
        ))}
      </>}
      {href === "/panduan-ai" && <>
        <path d="M27 22h184v95H86l-35 29v-29H27z" fill="#faf9f2"/>
        <path d="m75 52-18 17 18 17m40-34 18 17-18 17m-11-43L86 95" strokeWidth="6"/>
        <path d="M161 66h108v78h-18v21l-27-21h-63z" fill="#d9f24f"/>
        <path d="M215 75q3 27 32 30-29 3-32 30-3-27-32-30 29-3 32-30Z" fill="currentColor"/>
        <path d="M246 13v32m-16-16h32"/>
      </>}
    </svg>
  );
}

function Deck() {
  const [active, setActive] = useState(0);
  return (
    <figure className="home-deck" aria-label="Layanan Vault">
      <div className="home-stack">
        {services.map((service, index) => (
          <a key={service.href} href={service.href} className="home-sheet"
            data-layer={(index - active + services.length) % services.length}
            style={{background: service.color}} aria-label={service.action}
            inert={active !== index}>
            <span><strong>VAULT®</strong><span>0{index+1} / 03</span></span>
            <ServiceArt href={service.href}/>
            <b>{service.name}</b>
            <span className="service-action">{service.action}<ArrowRight size={19}/></span>
          </a>
        ))}
      </div>
      <figcaption>
        {services.map((service, index) => (
          <button key={service.href} aria-pressed={active === index}
            onClick={() => setActive(index)}>{service.name}</button>
        ))}
      </figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <SiteShell>
      <main>
        <section className="home-wrap home-intro">
          <div>
            <p className="home-kicker">React · TypeScript · Tailwind CSS</p>
            <h1>UI Component<br/><em>Vault</em></h1>
            <p className="max-w-[46ch] text-base leading-relaxed text-ink/70 sm:text-lg">
              Dari hero sampai footer, jelajahi komponen React hasil bedah desain. Coba tampilannya, lalu salin kode atau prompt AI untuk proyekmu.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-4 sm:gap-x-6">
              <a className="home-cta" href="/library">UI Component <ArrowRight size={19}/></a>
              <a href="/styles" className="flex items-center gap-2 text-sm font-semibold"><Pipette size={16}/> Style Library</a>
            </div>
          </div>
          <Deck/>
        </section>
        <section id="panduan" className="border-t border-hairline">
          <div className="home-wrap py-14 md:py-20">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-4xl font-black tracking-tight">Cara pakai</h2>
              <a href="/panduan-ai" className="flex items-center gap-2 text-sm font-bold hover:underline">Panduan AI <ArrowRight size={16}/></a>
            </div>
            <ol className="mt-9 grid gap-8 md:grid-cols-3">
              {[
                ["Pilih komponen", "Cari berdasarkan nama atau kategori. Gunakan tampilan daftar untuk membandingkan nama dan palet warna."],
                ["Coba pratinjau", "Buka kartu dan pilih Desktop, Tablet, atau Mobile untuk melihat perubahan tata letaknya."],
                ["Salin ke proyekmu", "Salin kode dari tab Code ke file TSX, atau gunakan AI Prompt untuk menyesuaikan desain bersama asisten AI."],
              ].map(([title, body], i) => (
                <li key={title} className="border-t border-ink/25 pt-5">
                  <h3 className="flex items-center gap-3 text-xl font-bold tracking-tight"><span className="font-mono text-xs text-ink/60">0{i+1}</span>{title}</h3>
                  <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-ink/70">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
