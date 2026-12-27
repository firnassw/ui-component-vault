// Trayek: a minibus network drawn like a metro map. Lines only run level, upright or at 45 degrees, colour always
// means one route, and the answer to "how do I get there" uses the same badges as the map.
const INK = '#16181D', RED = '#D23522', BLUE = '#1565D8', GREEN = '#0B8049', PLUM = '#B5179E', WATER = '#CFE7F7'
const BODY = { fontFamily: "'Overpass', 'Trebuchet MS', sans-serif" }
const HEAD = { fontFamily: "'Hammersmith One', 'Gill Sans', sans-serif" }

const LINES: [string, string, string][] = [
  ['22', PLUM, 'M1140 150V400L950 590L850 690H600'],
  ['07', GREEN, 'M900 90V470L800 570L740 630H470'],
  ['12', BLUE, 'M440 440H580L680 340H950L1010 280V90'],
  ['03', RED, 'M580 90V190L680 290L750 360V500L840 590H1150'],
]
type Stop = { x: number; y: number; name: string; at: 'left' | 'right' | 'top' | 'bottom'; colour?: string; note?: string }
const STOPS: Stop[] = [
  { x: 580, y: 90, name: 'Terminal Utara', at: 'left', colour: RED }, { x: 610, y: 220, name: 'Kebun Kopi', at: 'left', colour: RED }, { x: 750, y: 430, name: 'Masjid Tua', at: 'left', colour: RED },
  { x: 1060, y: 590, name: 'Kampung Nelayan', at: 'bottom', colour: RED }, { x: 1150, y: 590, name: 'Pantai', at: 'top', colour: RED },
  { x: 440, y: 440, name: 'Kampus', at: 'top', colour: BLUE }, { x: 610, y: 410, name: 'Asrama', at: 'left', colour: BLUE }, { x: 1010, y: 190, name: 'Stadion', at: 'left', colour: BLUE }, { x: 1010, y: 90, name: 'Bandara', at: 'left', colour: BLUE },
  { x: 900, y: 90, name: 'Pasar Induk', at: 'left', colour: GREEN }, { x: 900, y: 210, name: 'Stasiun', at: 'left', colour: GREEN }, { x: 640, y: 630, name: 'Pabrik Gula', at: 'top', colour: GREEN }, { x: 470, y: 630, name: 'Bendungan', at: 'top', colour: GREEN },
  { x: 1140, y: 150, name: 'Puskesmas', at: 'left', colour: PLUM }, { x: 1140, y: 330, name: 'Sekolah', at: 'left', colour: PLUM }, { x: 600, y: 690, name: 'Makam Kota', at: 'left', colour: PLUM },
  { x: 750, y: 340, name: 'Alun-Alun', at: 'top' }, { x: 900, y: 340, name: 'Balai Kota', at: 'top' }, { x: 810, y: 560, name: 'Jembatan', at: 'left' }, { x: 950, y: 590, name: 'Pasar Ikan', at: 'top' },
]
const OFFSET = { left: [-22, 6, 'end'], right: [22, 6, 'start'], top: [0, -22, 'middle'], bottom: [0, 36, 'middle'] } as const

function Badge({ line, big }: { line: string; big?: boolean }) {
  const colour = LINES.find(([name]) => name === line)![1]
  return (
    <span className={`inline-grid shrink-0 place-items-center text-white ${big ? 'h-14 w-[70px] text-[33px]' : 'h-9 w-12 text-[21px]'}`} style={{ ...HEAD, background: colour, borderRadius: 7, lineHeight: 1 }}>
      {line}
    </span>
  )
}

export default function Trayek() {
  return (
    <main className="relative h-[750px] w-[1200px] overflow-hidden bg-white" style={{ ...BODY, color: INK }}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hammersmith+One&family=Overpass:wght@500;700;900&display=swap" />
      <svg viewBox="0 0 1200 750" className="absolute inset-0" aria-hidden="true">
        <path d="M-40 530H500L760 790" fill="none" stroke={WATER} strokeWidth="50" strokeLinejoin="round" />
        <path d="M1200 640H1130L1010 760H1200Z" fill={WATER} />
        {LINES.map(([name, colour, path]) => (
          <path key={name} d={path} fill="none" stroke={colour} strokeWidth="17" strokeLinejoin="round" strokeLinecap="round" />
        ))}
        {LINES.map(([name, colour, path]) => {
          const [x, y] = path.slice(1).split(/[VHL ]/).map(Number)
          const side = name === '12'
          return (
            <g key={name} transform={`translate(${side ? x - 44 : x} ${side ? y : y - 34})`}>
              <rect x="-22" y="-15" width="44" height="30" rx="6" fill={colour} />
              <text y="8" textAnchor="middle" fill="#fff" fontSize="21" style={HEAD}>
                {name}
              </text>
            </g>
          )
        })}
        {STOPS.map(({ x, y, name, at, colour }) => {
          const [dx, dy, anchor] = OFFSET[at]
          const change = !colour
          return (
            <g key={name}>
              <circle cx={x} cy={y} r={change ? 15 : 8} fill="#fff" stroke={INK} strokeWidth={change ? 6 : 0} />
              <text x={x + dx * (change ? 1.35 : 1)} y={y + dy * (change && at === 'top' ? 1.35 : 1)} textAnchor={anchor} fontSize={change ? 23 : 18} fontWeight={change ? 900 : 700} fill={INK} stroke="#fff" strokeWidth="6" paintOrder="stroke" strokeLinejoin="round">
                {name}
              </text>
            </g>
          )
        })}
      </svg>

      <div className="absolute top-10 left-11 w-[395px]">
        <p className="text-[21px] font-bold">Trayek, angkot kota</p>
        <h1 className="mt-5 text-[78px] leading-[0.93] tracking-[-0.03em]" style={HEAD}>
          Naik apa ke pantai?
        </h1>
      </div>
      <ol className="absolute bottom-10 left-11 grid w-[330px] gap-5 text-[21px] leading-[1.2] font-bold">
        <li className="flex items-center gap-4">
          <Badge line="12" big /> Dari Kampus, turun di Alun-Alun
        </li>
        <li className="flex items-center gap-4">
          <Badge line="03" big /> Ganti di sini, turun di ujung jalur
        </li>
      </ol>
    </main>
  )
}
