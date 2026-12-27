// Strata: the page is a cross-section of the ground. Every layer is a section, drawn with the pattern geologists
// use for that rock, and the scale on the right is true: ten pixels to a metre.
const INK = '#2B1712', SOIL = '#4A2A1C', CLAY = '#C4502A', LIME = '#EBC565', WATER = '#1C7485', BASALT = '#2B1C33', SKY = '#C3DCD6'
const BODY = { fontFamily: "'National Park', 'Trebuchet MS', sans-serif" }
const HEAD = { fontFamily: "'Besley', Georgia, serif" }

/** The uneven top of a layer, from the left edge to the right. */
const edge = (base: number, seed: number, swell = 9) =>
  Array.from({ length: 101 }, (_, i) => {
    const x = i * 12
    return `${x} ${(base + swell * Math.sin(x / 170 + seed) + swell * 0.45 * Math.sin(x / 58 + seed * 2.3)).toFixed(1)}`
  }).join('L')
const layer = (base: number, seed: number, swell?: number) => `M${edge(base, seed, swell)}L1200 750L0 750Z`

const CAVE = 'M962 162C996 188 1012 236 990 292C968 338 906 336 858 350C760 372 694 432 684 512C676 590 722 640 802 650C902 660 1040 658 1092 612C1132 572 1120 482 1078 424C1048 384 1042 342 1052 292C1062 240 1040 196 1076 162Z'
/** Steps down the shaft, back and forth, then one long flight to the water. */
const STAIRS = (() => {
  let path = 'M1036 166'
  for (let flight = 0; flight < 4; flight++) for (let step = 0; step < 4; step++) path += `h${flight % 2 ? 10 : -10}v10`
  for (let step = 0; step < 15; step++) path += 'h-9.4v15.6'
  return path
})()
const TREES = [70, 104, 330, 352, 388, 610, 655, 676, 838, 1112, 1146]
const ground = (x: number) => 146 + 20 * Math.sin(x / 170 + 1) + 9 * Math.sin(x / 58 + 2.3)

export default function Strata() {
  return (
    <main className="relative h-[750px] w-[1200px] overflow-hidden" style={{ ...BODY, background: SKY, color: INK }}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Besley:wght@400;900&family=National+Park:wght@400;600;800&display=swap" />
      <svg viewBox="0 0 1200 750" className="absolute inset-0" aria-hidden="true">
        <defs>
          <pattern id="clay" width="46" height="22" patternUnits="userSpaceOnUse">
            <path d="M4 6h18M27 17h15" stroke="#A33E1D" strokeWidth="2.5" />
          </pattern>
          <pattern id="lime" width="96" height="44" patternUnits="userSpaceOnUse">
            <path d="M0 1h96M0 23h96M24 1v22M72 23v21" stroke="#D9AE48" strokeWidth="2" />
          </pattern>
          <pattern id="wet" width="96" height="44" patternUnits="userSpaceOnUse">
            <path d="M0 1h96M0 23h96M24 1v22M72 23v21" stroke="#2F8C9D" strokeWidth="2" />
          </pattern>
          <pattern id="basalt" width="40" height="34" patternUnits="userSpaceOnUse">
            <path d="M6 6l5 9l5-9M26 22l5 9l5-9" stroke="#4A3556" strokeWidth="2.2" fill="none" />
          </pattern>
          <clipPath id="cave">
            <path d={CAVE} />
          </clipPath>
        </defs>
        {TREES.map((x, i) => (
          <path key={x} d={`M${x - 10} ${ground(x) + 5}l10-${36 + (i % 3) * 12}l10 ${36 + (i % 3) * 12}z`} fill="#2F6B52" />
        ))}
        <path d={layer(146, 1, 20)} fill={SOIL} />
        <path d={layer(190, 2.2)} fill={CLAY} />
        <path d={layer(190, 2.2)} fill="url(#clay)" />
        <path d={layer(292, 0.6)} fill={LIME} />
        <path d={layer(292, 0.6)} fill="url(#lime)" />
        <path d={layer(566, 3.1, 5)} fill={WATER} />
        <path d={layer(566, 3.1, 5)} fill="url(#wet)" />
        <path d={layer(664, 4.4, 12)} fill={BASALT} />
        <path d={layer(664, 4.4, 12)} fill="url(#basalt)" />

        <path d={CAVE} fill="#180D20" />
        <g clipPath="url(#cave)">
          <path d="M716 330l12 74l14-70l10 118l16-116l12 58l14-62l18 128l16-130l12 44l20-52z" fill="#B98C33" />
          <path d="M1040 320l10 96l18-60l12 88l20-110z" fill="#B98C33" />
          <path d="M660 566H1140V670H660Z" fill="#2FA3B5" />
          <path d="M700 588h70M800 604h110M940 586h54M740 622h60M880 632h90M1020 612h48" stroke="#8FDCE3" strokeWidth="3.5" />
        </g>
        <path d={STAIRS} fill="none" stroke="#FFE3A0" strokeWidth="4" />
        {[[1022, 214], [1008, 292], [960, 408], [905, 500]].map(([x, y]) => (
          <circle key={y} cx={x} cy={y - 18} r="4.5" fill="#FFB52E" />
        ))}
        {[[948, 443], [930, 474]].map(([x, y]) => (
          <path key={y} d={`M${x - 5} ${y}v-13a5 5 0 0 1 10 0v13zM${x} ${y - 30}a5 5 0 1 1-.1 0`} fill="#FFF4D6" />
        ))}

        {/* Depth scale: 0 m is the doorstep of the cave, 42 m is the water. */}
        {Array.from({ length: 6 }, (_, i) => (
          <path key={i} d={`M1158 ${146 + i * 100}h14v100h-14z`} fill={i % 2 ? '#FFF4D6' : INK} stroke={INK} strokeWidth="2" />
        ))}
      </svg>

      <header className="absolute inset-x-12 top-7 flex items-baseline justify-between text-[19px]">
        <b className="text-[27px] font-black" style={HEAD}>
          Gua Banyu
        </b>
        <nav className="flex gap-9 pr-40 font-semibold">
          <span>Jalur turun</span>
          <span>Batuan</span>
          <span>Peta</span>
          <span>Tiket</span>
        </nav>
      </header>

      <p className="absolute top-[218px] left-12 w-[520px] text-[21px] leading-[1.35] font-semibold text-white">
        <b className="font-extrabold">Lempung merah.</b> Menahan hujan sampai airnya menemukan celah.
      </p>
      <h1 className="absolute top-[322px] left-12 w-[620px] text-[75px] leading-[1] font-black tracking-[-0.025em]" style={HEAD}>
        Turun sampai ke air
      </h1>
      <p className="absolute top-[494px] left-12 bg-[#2B1712] px-6 py-4 text-[21px] leading-none font-extrabold text-[#FFE3A0]">Ikut turun pukul delapan pagi</p>
      <p className="absolute top-[588px] left-12 w-[430px] text-[21px] leading-[1.35] font-semibold text-white">
        <b className="font-extrabold">Gamping basah.</b> Mata air di desa bawah berawal dari sini.
      </p>
      <p className="absolute top-[694px] left-12 text-[21px] font-semibold text-[#E9DDF0]">
        <b className="font-extrabold">Basal.</b> Lantai dari semuanya.
      </p>
      {([[146, '0 m', INK], [246, '10', '#FFFFFF'], [346, '20', INK], [446, '30', INK], [546, '40', INK], [646, '50', '#FFFFFF']] as const).map(([y, label, colour]) => (
        <span key={y} className="absolute right-[52px] -translate-y-1/2 text-[17px] font-extrabold" style={{ top: y + 12, color: colour }}>
          {label}
        </span>
      ))}
    </main>
  )
}
