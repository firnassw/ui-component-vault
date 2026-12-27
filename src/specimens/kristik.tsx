// Kristik: everything decorative is counted. Letters, roses and borders sit on one grid of cross-stitches, eight
// pixels each, in a handful of thread colours. Only the running text is set in type.
const CLOTH = '#3B1632', HOLE = '#2A0E24', BLUSH = '#F9C6D3', ROSE = '#F0729A', RED = '#D2264F', WINE = '#8F1440', LEAF = '#6DB36B', MOSS = '#2F7F55', GOLD = '#F2C14E'
const TYPE = { fontFamily: "'Averia Serif Libre', Georgia, serif" }
const CELL = 8

type Stitches = Map<string, string>
const cloth: Stitches = new Map()
const put = (x: number, y: number, colour: string) => cloth.set(`${x},${y}`, colour)

// Letters on a grid of seven by nine, each square two stitches wide.
const LETTERS: Record<string, string[]> = {
  M: ['1100011', '0110110', '0111110', '0101010', '0101010', '0100010', '0100010', '0100010', '1110111'],
  A: ['0001000', '0001000', '0010100', '0010100', '0100010', '0111110', '0100010', '1000001', '1100011'],
  W: ['1110111', '0100010', '0100010', '0101010', '0101010', '0101010', '0111110', '0010100', '0010100'],
  R: ['1111100', '0100010', '0100010', '0100010', '0111100', '0101000', '0100100', '0100010', '1110011'],
}
function write(word: string, left: number, top: number, colour: string) {
  ;[...word].forEach((letter, n) =>
    LETTERS[letter].forEach((row, y) =>
      [...row].forEach((on, x) => {
        if (on === '1') for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) put(left + n * 16 + x * 2 + a, top + y * 2 + b, colour)
      }),
    ),
  )
}
/** A rose seen from above: petals wind outwards and turn darker where they overlap. */
function rose(cx: number, cy: number, radius: number, tones: string[]) {
  for (let y = -radius; y <= radius; y++)
    for (let x = -radius; x <= radius; x++) {
      const r = Math.hypot(x, y)
      const a = Math.atan2(y, x)
      const rim = radius * (0.9 + 0.1 * Math.cos(a * 5 + 0.6))
      if (r > rim) continue
      const turn = (r / radius) * 3.1 - (a / (2 * Math.PI)) * 1 + 0.18 * Math.sin(a * 5)
      const fold = ((turn % 1) + 1) % 1
      put(cx + x, cy + y, r < radius * 0.14 ? tones[3] : fold < 0.2 ? tones[3] : fold < 0.48 ? tones[2] : fold < 0.78 ? tones[1] : tones[0])
    }
}
function leaf(x: number, y: number, dx: number, dy: number, length: number) {
  const size = Math.hypot(dx, dy)
  const [ux, uy] = [dx / size, dy / size]
  for (let v = -length; v <= length; v++)
    for (let u = -length; u <= length; u++) {
      const along = u * ux + v * uy
      const off = -u * uy + v * ux
      if (along < 0 || along > length) continue
      const half = length * 0.3 * Math.sin((Math.PI * along) / length) ** 0.8
      if (Math.abs(off) <= half) {
        const key = `${x + u},${y + v}`
        if (!cloth.has(key)) put(x + u, y + v, Math.abs(off) < 0.6 ? GOLD : off > 0 ? MOSS : LEAF)
      }
    }
}
const PINKS = [BLUSH, ROSE, RED, WINE], REDS = [ROSE, RED, WINE, '#5E0C2E']
rose(116, 34, 23, PINKS)
rose(136, 68, 15, REDS)
rose(88, 66, 12, PINKS)
rose(140, 12, 9, REDS)
for (const [x, y, dx, dy, size] of [[100, 16, -2, -1.6, 15], [96, 42, -3, 0.6, 15], [134, 48, 1, 1.4, 13], [138, 28, 2, -0.4, 14], [118, 62, -0.4, 2, 17], [104, 60, 0.4, 2, 14], [78, 64, -2, -1, 12], [80, 74, -2, 1, 12], [96, 76, 1.4, 1, 13], [124, 78, -1, 1, 13], [148, 56, 1, -1, 10], [122, 10, -1, -2, 11], [132, 6, -1.5, -0.6, 9]]) leaf(x, y, dx, dy, size)
write('MAWAR', 6, 17, BLUSH)
// A running border along the foot of the text: diamonds with a stitch between them.
for (let x = 6; x < 78; x++) {
  const step = (x - 6) % 6
  put(x, 39 + Math.abs(3 - step), GOLD)
  put(x, 45 - Math.abs(3 - step), step === 3 ? GOLD : RED)
}

/** All stitches of one colour as one path. The second leg of every cross lies on top, as it is sewn. */
const THREADS = [...new Set(cloth.values())].map((colour) => {
  const spots = [...cloth].filter(([, value]) => value === colour).map(([key]) => key.split(',').map((n) => +n * CELL))
  return { colour, under: spots.map(([x, y]) => `M${x + 1.4} ${y + 1.4}l5.2 5.2`).join(''), over: spots.map(([x, y]) => `M${x + 6.6} ${y + 1.4}l-5.2 5.2`).join('') }
})

export default function Kristik() {
  return (
    <main className="relative h-[750px] w-[1200px] overflow-hidden" style={{ ...TYPE, background: CLOTH, color: BLUSH }}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Averia+Serif+Libre:wght@400;700&display=swap" />
      <svg viewBox="0 0 1200 750" className="absolute inset-0" aria-hidden="true">
        <defs>
          <pattern id="aida" width={CELL} height={CELL} patternUnits="userSpaceOnUse">
            <path d="M0 0h2v2h-2z" fill={HOLE} />
          </pattern>
        </defs>
        <path d="M0 0H1200V750H0Z" fill="url(#aida)" />
        {THREADS.map(({ colour, under, over }) => (
          <g key={colour} fill="none" stroke={colour} strokeWidth="3.4" strokeLinecap="round">
            <path d={under} opacity="0.72" />
            <path d={over} />
          </g>
        ))}
      </svg>

      <header className="absolute top-10 left-12 flex w-[620px] items-baseline justify-between text-[22px]" style={{ background: CLOTH }}>
        <b className="text-[27px] font-bold">Kristik</b>
        <nav className="flex gap-8">
          <span>Pola</span>
          <span>Benang</span>
          <span>Belajar</span>
        </nav>
      </header>
      <div className="absolute top-[400px] left-12 w-[500px]" style={{ background: CLOTH }}>
        <p className="text-[28px] leading-[1.35]">Pola mawar untuk sarung bantal. Delapan warna benang, satu jarum, beberapa malam hujan.</p>
        <p className="mt-7 inline-block px-6 py-4 text-[24px] leading-none font-bold" style={{ background: BLUSH, color: CLOTH }}>
          Ambil polanya
        </p>
      </div>
    </main>
  )
}
