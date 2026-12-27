// Teleteks: a television text page, forty characters by twenty-five rows, eight colours and nothing else.
// Pictures are made the way the real thing made them, from blocks of two by three inside each character cell.
import type { ReactNode } from 'react'

const [YELLOW, CYAN, GREEN, RED, PINK, WHITE] = ['#FFFF00', '#00FFFF', '#00FF00', '#FF0000', '#FF00FF', '#FFFFFF']
const CELL = 30
const TYPE = { fontFamily: "'Sixtyfour', 'Courier New', monospace", fontSize: CELL, lineHeight: `${CELL}px`, fontVariationSettings: "'BLED' 0, 'SCAN' 10" }

const Text = ({ x, y, colour = WHITE, back, children }: { x: number; y: number; colour?: string; back?: string; children: ReactNode }) => (
  <span className="absolute whitespace-pre" style={{ left: x * CELL, top: y * CELL, height: CELL, color: colour, background: back }}>
    <span className="relative top-px">{children}</span>
  </span>
)

const LETTERS: Record<string, string[]> = {
  C: ['01111', '11000', '11000', '11000', '11000', '11000', '01111'],
  U: ['11011', '11011', '11011', '11011', '11011', '11011', '01110'],
  A: ['01110', '11011', '11011', '11111', '11011', '11011', '11011'],
}
/** A word in blocks, every letter pixel two blocks wide and two high. */
const word = (text: string) =>
  [...text].map((letter, n) => LETTERS[letter].map((row, y) => [...row].map((on, x) => (+on ? `M${(n * 12 + x * 2) * 15} ${y * 20}h30v20h-30z` : '')).join('')).join('')).join('')

/** Java and its neighbours in blocks of 15 by 10, from its north and south coast at each point. */
const JAVA = (() => {
  const north = [9, 7, 6, 4, 4, 4, 3, 3, 4, 4, 4, 5, 5, 5, 6, 6, 6, 7, 7, 8, 8, 8, 7, 7, 7, 7, 7, 7, 6, 4, 3, 3, 4, 6, 6, 6, 6, 6, 6, 6, 5, 5, 6, 7, 8, 8, 8, 9, 9, 9, 9, 9, 9, 8, 8, 8, 9, 10, 11, 12]
  const south = [11, 11, 11, 10, 10, 11, 12, 12, 13, 13, 14, 14, 14, 14, 14, 14, 14, 14, 13, 13, 13, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 18, 18, 18, 17]
  let path = ''
  north.forEach((top, x) => {
    path += `M${x * 15} ${top * 10}h15v${(south[x] - top) * 10}h-15z`
  })
  for (let x = 46; x < 58; x++) for (let y = 4; y < (x < 48 || x > 55 ? 6 : 7); y++) path += `M${x * 15} ${y * 10}h15v10h-15z`
  for (let x = 62; x < 69; x++) for (let y = 12 + Math.abs(x - 65); y < 18 - Math.abs(x - 65) / 2; y++) path += `M${x * 15} ${y * 10}h15v10h-15z`
  return path
})()

const CITIES: [string, string, string, string][] = [
  ['Jakarta', 'hujan sore', '31', CYAN],
  ['Semarang', 'berawan', '32', WHITE],
  ['Yogya', 'hujan malam', '30', CYAN],
  ['Surabaya', 'cerah', '34', WHITE],
]

export default function Teleteks() {
  return (
    <main className="relative h-[750px] w-[1200px] overflow-hidden bg-black" style={TYPE}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sixtyfour:BLED,SCAN@0,10&display=swap" />
      <Text x={1} y={0}>P300</Text>
      <Text x={7} y={0} colour={YELLOW}>Teleteks</Text>
      <Text x={17} y={0} colour={CYAN}>Sab 26 Des</Text>
      <Text x={31} y={0}>18:42:07</Text>

      <div className="absolute inset-x-0 bg-[#0000FF]" style={{ top: CELL, height: CELL * 15 }} />
      <svg viewBox="0 0 1200 750" className="absolute inset-0" shapeRendering="crispEdges" aria-hidden="true">
        <path d={word('CUACA')} fill={YELLOW} transform="translate(30 50)" />
        <path d={JAVA} fill={GREEN} transform="translate(75 262)" />
        <path d="M1050 60h60v20h30v20h30v60h-30v20h-30v20h-60v-20h-30v-20h-30v-60h30v-20h30z" fill={YELLOW} />
        <path d="M0 480h1200v10H0z" fill={CYAN} />
      </svg>
      <Text x={5} y={10} colour="#000000">31</Text>
      <Text x={17} y={11} colour="#000000">32</Text>
      <Text x={15} y={12} colour="#000000">30</Text>
      <Text x={24} y={12} colour="#000000">34</Text>
      <Text x={18} y={8}>Laut Jawa</Text>
      <Text x={2} y={14} colour={WHITE}>Samudra Hindia</Text>

      {CITIES.map(([city, sky, heat, colour], i) => (
        <div key={city}>
          <Text x={1} y={17 + i} colour={colour}>{city}</Text>
          <Text x={14} y={17 + i} colour={colour}>{sky}</Text>
          <Text x={34} y={17 + i} colour={YELLOW}>{heat} C</Text>
        </div>
      ))}
      <Text x={1} y={22} colour={PINK}>Besok bawa payung sebelum pukul 15</Text>
      <Text x={0} y={24} colour={WHITE} back={RED}> Berita   </Text>
      <Text x={10} y={24} colour="#000000" back={GREEN}> Olahraga </Text>
      <Text x={20} y={24} colour="#000000" back={YELLOW}> Jadwal   </Text>
      <Text x={30} y={24} colour="#000000" back={CYAN}> Musik    </Text>
    </main>
  )
}
