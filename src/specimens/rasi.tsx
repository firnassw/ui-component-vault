// Rasi: a star chart as a page. The stars are real, placed by their catalogue position and sized by brightness,
// around Orion, which Javanese farmers know as Waluku, the plough.
const NIGHT = '#0C2340', DEEP = '#081A31', PALE = '#F6E7B0', DUST = '#7C9BBD', CORAL = '#FF8D6B'
const TYPE = { fontFamily: "'Ysabeau', 'Gill Sans', 'Trebuchet MS', sans-serif" }

// Right ascension in hours, declination in degrees, magnitude. Epoch 2000.
const STARS: Record<string, [number, number, number]> = {
  Betelgeuse: [5.919, 7.41, 0.5], Rigel: [5.242, -8.2, 0.13], Bellatrix: [5.419, 6.35, 1.64], Saiph: [5.796, -9.67, 2.06],
  Alnitak: [5.679, -1.94, 1.77], Alnilam: [5.604, -1.2, 1.69], Mintaka: [5.533, -0.3, 2.23], Meissa: [5.586, 9.93, 3.39], Hatysa: [5.591, -5.91, 2.77], pi3: [4.831, 6.96, 3.16],
  Sirius: [6.752, -16.72, -1.46], Adhara: [6.977, -28.97, 1.5], Wezen: [7.14, -26.39, 1.84], Mirzam: [6.378, -17.96, 1.98], Aludra: [7.402, -29.3, 2.45],
  Procyon: [7.655, 5.22, 0.34], Gomeisa: [7.453, 8.29, 2.89],
  Castor: [7.577, 31.89, 1.58], Pollux: [7.755, 28.03, 1.14], Alhena: [6.629, 16.4, 1.93], Tejat: [6.383, 22.51, 2.87], Mebsuta: [6.732, 25.13, 3.06],
  Aldebaran: [4.599, 16.51, 0.85], Elnath: [5.438, 28.61, 1.65], Tianguan: [5.627, 21.14, 3],
  Alcyone: [3.791, 24.11, 2.87], Atlas: [3.819, 24.05, 3.63], Electra: [3.748, 24.11, 3.7], Maia: [3.763, 24.37, 3.87], Merope: [3.772, 23.95, 4.18],
  Capella: [5.278, 46, 0.08], Menkalinan: [5.992, 44.95, 1.9], Mahasim: [5.995, 37.21, 2.62], Hassaleh: [4.95, 33.17, 2.69],
  Mirfak: [3.405, 49.86, 1.79], Algol: [3.136, 40.96, 2.12], Hamal: [2.12, 23.46, 2], Sheratan: [1.911, 20.81, 2.64], Menkar: [3.038, 4.09, 2.53],
  Cursa: [5.131, -5.09, 2.79], Zaurak: [3.967, -13.51, 2.95], Acamar: [2.971, -40.3, 2.88],
  Arneb: [5.545, -17.82, 2.58], Nihal: [5.471, -20.76, 2.84], muLep: [5.215, -16.21, 3.31], epsLep: [5.091, -22.37, 3.19], Phact: [5.661, -34.07, 2.64], Wazn: [5.849, -35.77, 3.12],
  Canopus: [6.399, -52.7, -0.74], Naos: [8.06, -40, 2.25], piPup: [7.286, -37.1, 2.7], nuPup: [6.629, -43.2, 3.17], Tureis: [8.126, -24.3, 2.81], Regor: [8.159, -47.34, 1.78], Suhail: [9.133, -43.43, 2.21],
  Alphard: [9.46, -8.66, 1.98], Regulus: [10.14, 11.97, 1.35], Achernar: [1.629, -57.24, 0.46],
}
const PLOUGH = [['Bellatrix', 'Mintaka'], ['Mintaka', 'Alnilam'], ['Alnilam', 'Alnitak'], ['Alnitak', 'Saiph'], ['Saiph', 'Rigel'], ['Rigel', 'Mintaka'], ['Alnitak', 'Betelgeuse'], ['Betelgeuse', 'Bellatrix'], ['Alnilam', 'Hatysa']]
const OTHERS = [['Sirius', 'Mirzam'], ['Sirius', 'Wezen'], ['Wezen', 'Adhara'], ['Wezen', 'Aludra'], ['Procyon', 'Gomeisa'], ['Castor', 'Pollux'], ['Castor', 'Mebsuta'], ['Mebsuta', 'Tejat'], ['Pollux', 'Alhena'], ['Aldebaran', 'Elnath'], ['Aldebaran', 'Tianguan'], ['Capella', 'Menkalinan'], ['Menkalinan', 'Mahasim'], ['Mahasim', 'Elnath'], ['Elnath', 'Hassaleh'], ['Hassaleh', 'Capella'], ['Mirfak', 'Algol'], ['Hamal', 'Sheratan'], ['Arneb', 'Nihal'], ['Arneb', 'muLep'], ['Nihal', 'epsLep'], ['muLep', 'epsLep'], ['Phact', 'Wazn'], ['Naos', 'piPup'], ['piPup', 'nuPup'], ['nuPup', 'Canopus'], ['Regor', 'Naos'], ['Regor', 'Suhail']]
const NAMED: Record<string, [number, number, 'start' | 'end']> = { Betelgeuse: [-14, -8, 'end'], Rigel: [15, 16, 'start'], Sirius: [-18, 6, 'end'], Procyon: [-14, 5, 'end'], Aldebaran: [14, 5, 'start'], Capella: [14, 0, 'start'], Canopus: [15, 6, 'start'], Pollux: [-12, 5, 'end'], Alcyone: [16, 6, 'start'] }
const LOCAL: Record<string, string> = { Alcyone: 'Kartika' }

const CX = 800, CY = 382, R = 322, REACH = 58
const rad = Math.PI / 180
/** Equal-distance projection centred on the belt. East is left, as when looking up. */
function place([hours, dec]: readonly number[]): [number, number] {
  const a = (hours - 5.6) * 15 * rad, d = dec * rad
  const far = Math.acos(Math.cos(d) * Math.cos(a))
  const scale = far ? (far / rad / REACH) * (R / Math.sin(far)) : 0
  return [CX - Math.cos(d) * Math.sin(a) * scale, CY - Math.sin(d) * scale]
}
const line = (points: [number, number][]) => 'M' + points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')
const link = (pairs: string[][]) => pairs.map(([a, b]) => line([place(STARS[a]), place(STARS[b])])).join('')
const range = (from: number, to: number, step: number) => Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => from + i * step)
const GRID = [...range(-40, 40, 20).map((dec) => line(range(1.4, 9.8, 0.2).map((hours) => place([hours, dec])))), ...range(2, 9, 1).map((hours) => line(range(-58, 58, 4).map((dec) => place([hours, dec]))))].join('')
/** East is on the left, because a sky chart is read looking up. */
const WINDS = ['Utara', 'Barat laut', 'Barat', 'Barat daya', 'Selatan', 'Tenggara', 'Timur', 'Timur laut']

export default function Rasi() {
  return (
    <main className="relative h-[750px] w-[1200px] overflow-hidden" style={{ ...TYPE, background: NIGHT, color: PALE }}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Ysabeau:wght@300;500;700;800&display=swap" />
      <svg viewBox="0 0 1200 750" className="absolute inset-0" aria-hidden="true">
        <defs>
          <clipPath id="sky">
            <circle cx={CX} cy={CY} r={R} />
          </clipPath>
        </defs>
        <circle cx={CX} cy={CY} r={R + 46} fill={DEEP} />
        <circle cx={CX} cy={CY} r={R} fill="#123055" />
        <g clipPath="url(#sky)">
          <path d={GRID} fill="none" stroke="#2C5282" strokeWidth="1.4" />
          <path d={line(range(1.4, 9.8, 0.2).map((hours) => place([hours, 0])))} fill="none" stroke={DUST} strokeWidth="1.8" strokeDasharray="9 7" />
          <path d={link(OTHERS)} stroke={DUST} strokeWidth="1.8" fill="none" />
          <path d={link(PLOUGH)} stroke={CORAL} strokeWidth="5" strokeLinecap="round" fill="none" />
          {Object.entries(STARS).map(([name, star]) => {
            const [x, y] = place(star)
            return <circle key={name} cx={x} cy={y} r={Math.max(2.2, 8.2 - star[2] * 1.9)} fill={PALE} stroke="#123055" strokeWidth={star[2] > 3 ? 0 : 2.5} />
          })}
        </g>
        {Array.from({ length: 144 }, (_, i) => {
          const a = i * 2.5 * rad, long = i % 18 === 0
          return <path key={i} d={line([[CX + Math.cos(a) * R, CY + Math.sin(a) * R], [CX + Math.cos(a) * (R + (long ? 16 : 7)), CY + Math.sin(a) * (R + (long ? 16 : 7))]])} stroke={long ? PALE : DUST} strokeWidth={long ? 3 : 1.5} />
        })}
        <circle cx={CX} cy={CY} r={R} fill="none" stroke={PALE} strokeWidth="2.5" />
        {WINDS.map((wind, i) => {
          // The lower half is turned round, so no name stands on its head.
          const low = i > 2 && i < 6
          return (
            <text key={wind} transform={`rotate(${i * 45 + (low ? 180 : 0)} ${CX} ${CY}) translate(${CX} ${low ? CY + R + 36 : CY - R - 21})`} textAnchor="middle" fill={i === 6 ? CORAL : PALE} fontSize="21" fontWeight={i === 6 ? 800 : 500}>
              {wind}
            </text>
          )
        })}
        {Object.entries(NAMED).map(([name, [dx, dy, anchor]]) => {
          const [x, y] = place(STARS[name])
          return (
            <text key={name} x={x + dx} y={y + dy} textAnchor={anchor} fill={PALE} fontSize="19" fontWeight="500">
              {LOCAL[name] ?? name}
            </text>
          )
        })}
      </svg>

      <header className="absolute top-9 left-12 text-[21px] leading-7 font-medium">
        <b className="text-[25px] font-extrabold">Rasi</b>
        <br />
        Almanak langit malam
      </header>
      <h1 className="absolute top-[178px] left-11 text-[146px] leading-none font-light tracking-[-0.035em]">Waluku</h1>
      <p className="absolute top-[372px] left-12 w-[318px] text-[25px] leading-[1.32] font-medium">
        Petani Jawa melihat Orion sebagai bajak. Saat ia kembali di langit timur, musim tanam sudah dekat.
      </p>
      <p className="absolute bottom-10 left-12 w-[336px] border-t-2 border-[#FF8D6B] pt-3 text-[21px] leading-7 font-bold text-[#FF8D6B]">Lihat malam ini, menghadap timur</p>
      <nav className="absolute top-9 right-12 grid gap-1.5 text-right text-[21px] leading-7 font-medium" style={{ width: 90 }}>
        <span>Peta</span>
        <span>Musim</span>
        <span>Cerita</span>
      </nav>
    </main>
  )
}
