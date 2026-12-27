// Kuning: the telephone directory as a layout. Density is the point: narrow columns, leader dots, guide words,
// a thumb index, and advertisements that shout with weight instead of colour.
import type { ReactNode } from 'react'

const YELLOW = '#FFD21F', BLACK = '#121212'
const TYPE = { fontFamily: "'Libre Franklin', 'Arial Narrow', Arial, sans-serif" }

const TRADES: [string, string[]][] = [
  ['Tukang cukur', ['Asgar Rapi', 'Bintang Muda', 'Gaya Baru', 'Pangkas Sehati', 'Poni Lurus', 'Rapi Jali']],
  ['Tukang emas', ['Berlian Kecil', 'Cincin Setia', 'Kilau Pagi', 'Mulya Murni']],
  ['Tukang gigi', ['Geraham Kuat', 'Senyum Lebar']],
  ['Tukang jahit', ['Benang Mas', 'Jarum Halus', 'Kebaya Ayu', 'Pas Badan', 'Setelan Rapi', 'Sulam Lestari', 'Tiga Peniti']],
  ['Tukang jam', ['Detik Tepat', 'Jarum Panjang', 'Waktu Kita']],
  ['Tukang kaca', ['Bening Selalu', 'Cermin Jernih', 'Potong Siku']],
  ['Tukang kayu', ['Jati Tua', 'Meja Kokoh', 'Pahat Sari', 'Serut Halus', 'Sudut Siku']],
  ['Tukang kunci', ['Anak Kunci', 'Gembok Aman', 'Kunci Kembar', 'Putar Kiri']],
  ['Tukang patri', ['Ember Utuh', 'Panci Selamat', 'Timah Panas']],
]
type Row = { head?: string; name?: string; stall?: string }
const ROWS: Row[] = TRADES.flatMap(([head, names], t) => [{ head }, ...names.map((name, i) => ({ name, stall: `${'ABCDE'[(t * 3 + i) % 5]} ${((t * 17 + i * 11) % 48) + 1}` }))])

const List = ({ from, to }: { from: number; to: number }) => (
  <div className="text-[14.5px] leading-[19px]">
    {ROWS.slice(from, to).map((row, i) =>
      row.head ? (
        <h3 key={i} className={`border-t-[3px] border-black pt-1 pb-0.5 text-[17px] leading-5 font-black ${i ? 'mt-2.5' : ''}`}>
          {row.head}
        </h3>
      ) : (
        <p key={i} className="flex items-baseline gap-1">
          <span className="whitespace-nowrap">{row.name}</span>
          <i className="mb-1 flex-1 border-b-2 border-dotted border-black" />
          <b className="font-bold whitespace-nowrap">{row.stall}</b>
        </p>
      ),
    )}
  </div>
)
const Ad = ({ children, className }: { children: ReactNode; className: string }) => <div className={`relative overflow-hidden border-[5px] border-black ${className}`}>{children}</div>

export default function Kuning() {
  return (
    <main className="relative h-[750px] w-[1200px] overflow-hidden" style={{ ...TYPE, background: YELLOW, color: BLACK }}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@400;700;900&display=swap" />
      <header className="absolute top-6 right-[92px] left-9 flex items-end justify-between border-b-[7px] border-black pb-2 text-[25px] leading-none font-black">
        <span>Tukang cukur</span>
        <span className="text-[17px] font-bold">Direktori Pasar Lama, halaman 212</span>
        <span>Tukang patri</span>
      </header>

      <div className="absolute top-[86px] right-[92px] bottom-7 left-9 grid grid-cols-4 grid-rows-[330px_1fr] gap-x-5 gap-y-4">
        <div className="row-span-2 flex flex-col gap-4 overflow-hidden">
          <div className="grid h-[150px] shrink-0 place-items-center bg-black text-[164px] leading-none font-black tracking-[-0.04em] text-[#FFD21F]">
            <span className="-translate-y-[6px]">T</span>
          </div>
          <List from={0} to={7} />
          <Ad className="flex-1 bg-white">
            <svg viewBox="0 0 200 172" className="mx-auto mt-3 w-[168px]" aria-hidden="true">
              <path d="M100 14C46 14 12 52 8 100c14-14 32-14 46 0c12-14 34-14 46 0c12-14 34-14 46 0c14-14 32-14 46 0C188 52 154 14 100 14Z" />
              <path d="M100 4v142a16 16 0 0 0 32 0" fill="none" stroke="#121212" strokeWidth="9" />
              <path d="M100 20C78 40 60 66 54 98M100 20c22 20 40 46 46 78" fill="none" stroke="#fff" strokeWidth="4" />
            </svg>
            <p className="px-4 pt-2 text-[31px] leading-[0.95] font-black tracking-[-0.03em]">Jangan dibuang dulu</p>
            <p className="px-4 pt-2 text-[16px] leading-5 font-bold">Payung patah jari masih bisa. C 7</p>
          </Ad>
        </div>
        <div className="row-span-2 flex flex-col justify-between overflow-hidden">
          <List from={7} to={31} />
          <Ad className="flex items-center justify-between px-3 py-3 text-[25px] leading-[1] font-black tracking-[-0.02em]">
            Panci
            <br />
            bocor?
            <span className="bg-black px-2.5 py-2 text-[21px] tracking-normal text-[#FFD21F]">E 41</span>
          </Ad>
        </div>
        <Ad className="col-span-2 bg-black text-[#FFD21F]">
          <p className="absolute top-5 left-6 text-[80px] leading-[0.88] font-black tracking-[-0.045em]">
            Kunci
            <br />
            hilang?
          </p>
          <svg viewBox="0 0 300 130" className="absolute right-[-22px] bottom-5 w-[336px]" aria-hidden="true">
            <path fill={YELLOW} fillRule="evenodd" d="M66 8a57 57 0 1 0 50 84h64l13-14l13 14l13-14l13 14l13-14l13 14h12l19-19v-16h-172a57 57 0 0 0-50-49ZM44 45a20 20 0 1 1 0 40a20 20 0 0 1 0-40Z" />
          </svg>
          <p className="absolute bottom-5 left-6 text-[21px] leading-6 font-bold text-white">
            Digandakan
            <br />
            sambil ditunggu
          </p>
          <p className="absolute top-6 right-6 bg-[#FFD21F] px-3 py-2 text-[23px] leading-none font-black text-black">B 14</p>
        </Ad>

        <List from={31} to={42} />
        <div className="flex flex-col gap-4 overflow-hidden">
          <Ad className="shrink-0">
            <svg viewBox="0 0 236 100" className="mt-2.5 ml-3 w-[186px]" aria-hidden="true">
              <path d="M30 9a15 15 0 1 0 .1 0M30 61a15 15 0 1 0 .1 0" fill="none" stroke="#121212" strokeWidth="9" />
              <path d="M44 20L230 80q-16 10-34 4L38 38ZM44 80L230 20q-16-10-34-4L38 62Z" />
              <circle cx="92" cy="50" r="5" fill="#FFD21F" />
            </svg>
            <p className="flex items-end justify-between px-3 pt-1 pb-3 text-[25px] leading-[1] font-black tracking-[-0.02em]">
              <span>
                Baju
                <br />
                kebesaran?
              </span>
              <span className="bg-black px-2.5 py-2 text-[21px] tracking-normal text-[#FFD21F]">D 31</span>
            </p>
          </Ad>
          <List from={42} to={46} />
        </div>
      </div>

      <ol className="absolute inset-y-0 right-0 flex w-14 flex-col bg-black text-[17px] leading-none font-black text-[#FFD21F]">
        {[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((letter) => (
          <li key={letter} className={`grid flex-1 place-items-center ${letter === 'T' ? 'flex-[2.4] bg-[#FFD21F] text-[34px] text-black' : ''}`}>
            {letter}
          </li>
        ))}
      </ol>
    </main>
  )
}
