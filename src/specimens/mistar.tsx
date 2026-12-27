// Mistar: a stationery shop where the ruler is the layout. Five pixels are one millimetre everywhere on the page,
// so every object, gap and margin can be read off the scale at the bottom.
import type { ReactNode } from 'react'

const PAPER = '#F1F3F3', INK = '#26292C', LEAD = '#5E666C', LINE = '#C6CDD0', RED = '#D8342B'
const MM = 5
const TYPE = { fontFamily: "'Zen Kaku Gothic New', 'Hiragino Sans', 'Segoe UI', sans-serif" }

/** An object with thin lines from both of its ends down to the ruler. */
function Item({ from, size, y, height, name, price, children }: { from: number; size: number; y: number; height: number; name: string; price: string; children: ReactNode }) {
  const left = from * MM, right = (from + size) * MM
  return (
    <g>
      <path d={`M${left} ${y + height + 10}V646M${right} ${y + height + 10}V646`} stroke={LINE} strokeWidth="1.5" />
      <g transform={`translate(${left} ${y})`}>{children}</g>
      <text x={left} y={y - 38} fontSize="18" fontWeight="700" fill={INK}>
        {name}
      </text>
      <text x={left} y={y - 14} fontSize="16" fill={LEAD}>
        {size} mm, {price}
      </text>
    </g>
  )
}

export default function Mistar() {
  return (
    <main className="relative h-[750px] w-[1200px] overflow-hidden" style={{ ...TYPE, background: PAPER, color: INK }}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap" />
      <svg viewBox="0 0 1200 750" className="absolute inset-0" aria-hidden="true">
        <Item from={20} size={175} y={322} height={37} name="Pensil HB" price="Rp6.000">
          <path d="M0 5q0-5 5-5h20v37h-20q-5 0-5-5z" fill={RED} />
          <path d="M25 0h30v37h-30z" fill="#B9C1C5" />
          <path d="M31 0v37M37 0v37M43 0v37M49 0v37" stroke="#8D979D" strokeWidth="2.5" />
          <path d="M55 0h713v12.300h-713z" fill="#4A5258" />
          <path d="M55 12.300h713v12.400h-713z" fill="#343A3F" />
          <path d="M55 24.700h713v12.300h-713z" fill="#23272A" />
          <path d="M768 0L875 18.500L768 37q9-6 0-12.300q9-6 0-12.400q9-6 0-12.300z" fill="#E7C79B" />
          <path d="M847 13.700L875 18.500L847 23.300q4-4.800 0-9.600z" fill={INK} />
          <text x="96" y="24" fontSize="13" fontWeight="700" fill="#EDEFF0">
            Mistar HB
          </text>
        </Item>
        <Item from={25} size={43} y={492} height={85} name="Penghapus" price="Rp4.500">
          <path d="M0 8q0-8 8-8h199q8 0 8 8v69q0 8-8 8h-199q-8 0-8-8z" fill="#FFFFFF" stroke={LINE} strokeWidth="1.500" />
          <path d="M62 0h153v85h-153z" fill={INK} />
          <path d="M62 58h153v9h-153z" fill={RED} />
          <text x="80" y="38" fontSize="20" fontWeight="700" fill="#FFFFFF">
            Mistar
          </text>
        </Item>
        <Item from={86} size={33} y={526} height={45} name="Penjepit kertas" price="Rp500 sebuah">
          <path d="M28 40H142a17.500 17.500 0 0 0 0-35H18a13.500 13.500 0 0 0 0 27H126a8.500 8.500 0 0 0 0-17H46" fill="none" stroke={LEAD} strokeWidth="4.500" strokeLinecap="round" />
        </Item>
        <Item from={138} size={25} y={497} height={75} name="Rautan" price="Rp3.000">
          <path d="M0 0H125V75H0Z" fill="#B9C1C5" />
          <path d="M0 0H125V18H0ZM0 57H125V75H0Z" fill="#9AA5AA" />
          <path d="M22 18L98 28V47L22 57Z" fill="#E4E9EB" stroke={LEAD} strokeWidth="1.500" />
          <circle cx="62" cy="37.500" r="7" fill={LEAD} />
          <path d="M57 37.500h10" stroke="#E4E9EB" strokeWidth="2" />
        </Item>
        <Item from={199} size={37} y={497} height={75} name="Buku saku" price="Rp12.000">
          <path d="M0 0H185V75H0Z" fill="#FFFFFF" stroke={LINE} strokeWidth="1.500" />
          <path d="M0 0H22V75H0Z" fill={RED} />
          <path d="M40 22H165M40 38H165M40 54H165" stroke={LINE} strokeWidth="1.500" />
        </Item>

        {/* The ruler. */}
        <path d="M0 646H1200V750H0Z" fill="#FFFFFF" />
        <path d="M0 646H1200" stroke={INK} strokeWidth="2" />
        <path d={Array.from({ length: 241 }, (_, i) => (i % 5 ? `M${i * MM} 646v16` : '')).join('')} stroke={LEAD} strokeWidth="1.200" />
        <path d={Array.from({ length: 49 }, (_, i) => `M${i * 5 * MM} 646v${i % 2 ? 26 : 38}`).join('')} stroke={INK} strokeWidth="2" />
        {Array.from({ length: 23 }, (_, i) => (
          <text key={i} x={(i + 1) * 50} y="711" textAnchor="middle" fontSize="20" fontWeight="500" fill={INK}>
            {i + 1}
          </text>
        ))}
        <path d="M100 646V627l-8-12h16l-8 12M975 646V627l-8-12h16l-8 12" fill={RED} stroke={RED} strokeWidth="2" />
      </svg>

      <header className="absolute top-[50px] right-[100px] left-[100px] flex items-baseline justify-between text-[18px] font-medium">
        <b className="text-[22px] font-bold">Mistar</b>
        <nav className="flex gap-10">
          <span>Tulis</span>
          <span>Hapus</span>
          <span>Jepit</span>
          <span>Keranjang</span>
        </nav>
      </header>
      <h1 className="absolute top-[116px] left-[100px] w-[560px] text-[34px] leading-[1.4] font-bold tracking-[-0.01em]">Alat tulis yang ukurannya bisa kamu baca sendiri.</h1>
    </main>
  )
}
