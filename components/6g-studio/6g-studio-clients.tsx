/* ------------------------------------------------------------------ */
/* 6G Studio — Clients                                              */
/* Rebuild bersih dari 6g-studio.com (tanpa logo asli). Strip logo    */
/* klien sebagai wordmark teks yang saling tumpang tindih (-12px)      */
/* seperti di situs aslinya, lalu daftar lengkap 44 nama klien.       */
/* ------------------------------------------------------------------ */

export type SixGStudioClientsProps = {
  /** Label kecil di atas strip logo. */
  label?: string;
  /** Logo klien (default 9 logo situs). */
  logos?: string[];
  /** Daftar lengkap nama klien. */
  clients?: string[];
};

const DEFAULT_LOGOS = [
  "TF1",
  "adidas",
  "Kultur",
  "Ubisoft",
  "Karmine Corp",
  "Popcorn",
  "Keleops",
  "Ligue 1",
  "Webedia",
];

const DEFAULT_CLIENTS = [
  "01net", "Agence Tali", "Aminematue", "Annatituude", "Brak",
  "Brandon Le Proktor", "Bruce Grannec", "Ciryl Gane", "EA Sports",
  "Edenlz", "eLigue 1", "Fares Salvatore", "Fianso", "Gotaga",
  "Hasheur", "Helydia", "Hyperswap", "Idreau", "Ikuzo!", "JK Groupe",
  "Journal du Geek", "Karmine Corp", "Kings League", "Kultur",
  "MMA Arena", "Ninho", "Orbi Content", "Pape San", "Peggy Gou",
  "Play Two", "Popcorn", "Presse Citron", "Salahdine Parnasse",
  "Sasso", "Seth Gueko", "Skyyart", "TF1", "TFX", "Ubisoft",
  "Wartek", "Webedia", "WRLD Mag", "Yass Encore", "Zack Nani",
];

export default function SixGStudioClients({
  label = "My clients include",
  logos = DEFAULT_LOGOS,
  clients = DEFAULT_CLIENTS,
}: SixGStudioClientsProps) {
  return (
    <section className="w-full bg-[#FFFFFF] text-[#000000]">
      <div className="mx-auto w-full max-w-[1024px] px-6 py-16 sm:py-20">
        {/* Label */}
        <p className="text-[8px] leading-none font-medium tracking-[0.2em] text-[#7F7F7F] uppercase">
          {label}
        </p>

        {/* Strip logo: wordmark saling tumpang tindih */}
        <div className="mt-8 flex flex-wrap items-center">
          {logos.map((logo, index) => (
            <span
              key={logo}
              className={`font-6g-display flex h-14 items-center border border-[#E5E5E5] bg-[#FFFFFF] px-5 text-sm font-bold tracking-[0.06em] whitespace-nowrap uppercase ${
                index > 0 ? "-ml-3" : ""
              }`}
            >
              {logo}
            </span>
          ))}
        </div>

        {/* Daftar lengkap klien */}
        <div className="mt-14">
          <p className="text-[10px] leading-none tracking-[0.14em] text-[#7F7F7F] uppercase tabular-nums">
            {clients.length} clients
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-4">
            {clients.map((client) => (
              <li
                key={client}
                className="border-t border-black/10 py-2.5 text-[10px] leading-snug tracking-[0.14em] text-[#555555] uppercase"
              >
                {client}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
