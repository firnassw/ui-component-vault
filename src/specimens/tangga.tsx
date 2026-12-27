// Tangga: one building, one sun. Everything is drawn in isometric boxes with three tones each, so depth comes from
// light alone, and a single blue staircase answers the sky.
const SKY = '#8ED0EE', PLUM = '#5B1631', PALE = '#FFE1D2'
const CORAL = ['#FFB8A0', '#EF6F58', '#BE3B4C'], PINK = ['#FFDCCB', '#F7A48F', '#DB6C68'], BLUE = ['#79BDEB', '#2F82C9', '#1C5798'], WHITE = ['#FFF3EA', '#F9CDBB', '#E9A396']
const HEAD = { fontFamily: "'Josefin Sans', 'Century Gothic', sans-serif" }

const UNIT = 30, OX = 742, OY = 372
type Point = [number, number, number]
/** x runs to the lower right, y to the lower left, z straight up. */
const at = ([x, y, z]: Point) => `${(OX + (x - y) * UNIT * 0.866).toFixed(1)} ${(OY + (x + y) * UNIT * 0.5 - z * UNIT).toFixed(1)}`
const face = (points: Point[]) => `M${points.map(at).join('L')}Z`

type Box = [x: number, y: number, z: number, width: number, depth: number, height: number, tone: string[]]
// The thin stroke in the same colour closes the hairline gaps between neighbouring boxes.
const Block = ({ box: [x, y, z, w, d, h, [top, left, right]] }: { box: Box }) => {
  const [X, Y, Z] = [x + w, y + d, z + h]
  return (
    <>
      <path d={face([[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]])} fill={top} stroke={top} strokeWidth="0.8" />
      <path d={face([[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]])} fill={left} stroke={left} strokeWidth="0.8" />
      <path d={face([[X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]])} fill={right} stroke={right} strokeWidth="0.8" />
    </>
  )
}
/** An arched opening on the left or right side of a box. */
function Arch({ side, wall, from, z, width, height, fill }: { side: 'left' | 'right'; wall: number; from: number; z: number; width: number; height: number; fill: string }) {
  const spot = (a: number, up: number): Point => (side === 'left' ? [from + a, wall, z + up] : [wall, from + a, z + up])
  const r = width / 2
  const curve = Array.from({ length: 17 }, (_, i) => spot(r - r * Math.cos((Math.PI * i) / 16), height - r + r * Math.sin((Math.PI * i) / 16)))
  return <path d={face([spot(0, 0), ...curve, spot(width, 0)])} fill={fill} />
}
/** Steps that come down towards the viewer, along y. */
const flight = (x: number, y: number, width: number, top: number, bottom: number, count: number, run: number, tone: string[]): Box[] =>
  Array.from({ length: count }, (_, i) => [x, y + i * run, bottom, width, run, ((top - bottom) * (count - i)) / count, tone])

const STAIR_A = flight(0.7, 3, 1.8, 9.4, 0.5, 18, 0.42, BLUE)
const STAIR_B = flight(5.1, 3, 1.5, 5.6, 0.5, 11, 0.42, WHITE)
const STAIR_C: Box[] = Array.from({ length: 6 }, (_, i) => [7.4 + i * 0.42, 0.6, 0.5, 0.42, 1.6, 5.1 - (i + 1) * 0.36, PINK])

export default function Tangga() {
  return (
    <main className="relative h-[750px] w-[1200px] overflow-hidden" style={{ background: SKY, color: PLUM }}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@300;400;600&display=swap" />
      <svg viewBox="0 0 1200 750" className="absolute inset-0" aria-hidden="true">
        <circle cx="1040" cy="150" r="66" fill="#FFF3EA" />
        <Block box={[-1.4, -1.4, -9, 15, 15.4, 9.5, PINK]} />
        {/* Shadows lie to the right of what stands up. */}
        <path d={face([[3, 0, 0.5], [4.4, 1.4, 0.5], [4.4, 3, 0.5], [3, 3, 0.5]])} fill="#E98F80" />
        <path d={face([[12.6, 0, 0.5], [13.6, 1.4, 0.5], [13.6, 4, 0.5], [12.6, 3, 0.5]])} fill="#E98F80" />
        <path d={face([[6.6, 3, 0.5], [9, 3, 0.5], [6.6, 7.62, 0.5]])} fill="#E98F80" />
        <path d={face([[2.5, 3, 0.5], [4.9, 3, 0.5], [2.5, 10.56, 0.5]])} fill="#E98F80" />

        <Block box={[0, 0, 0.5, 3, 3, 8.9, CORAL]} />
        <Block box={[0.8, 0.6, 9.4, 1.4, 1.4, 1.5, WHITE]} />
        <Block box={[3, 0.8, 4.9, 1.2, 1.2, 0.7, PINK]} />
        <Block box={[4.2, 0, 0.5, 3.2, 3, 5.1, CORAL]} />
        <Arch side="right" wall={3} from={0.8} z={6.4} width={1.3} height={2} fill={PLUM} />
        {STAIR_C.map((box, i) => (
          <Block key={i} box={box} />
        ))}
        <Block box={[9.9, 0, 0.5, 2.7, 3, 2.9, CORAL]} />
        <Arch side="left" wall={3} from={10.5} z={0.5} width={1.5} height={2.2} fill={PLUM} />
        <Arch side="right" wall={12.6} from={0.8} z={0.5} width={1.4} height={2.1} fill="#4A1028" />
        <Block box={[10.6, 0.8, 3.4, 1.1, 1.1, 0.9, WHITE]} />

        {STAIR_A.map((box, i) => (
          <Block key={i} box={box} />
        ))}
        {STAIR_B.map((box, i) => (
          <Block key={i} box={box} />
        ))}
        {/* The pool, one step below the terrace. */}
        <path d={face([[8, 6, 0.5], [12.4, 6, 0.5], [12.4, 12.4, 0.5], [8, 12.4, 0.5]])} fill={BLUE[2]} />
        <path d={face([[8, 6.5, 0.5], [11.9, 6.5, 0.5], [11.9, 12.4, 0.5], [8, 12.4, 0.5]])} fill={BLUE[0]} />
        <path d={face([[8.8, 8, 0.5], [10.4, 8, 0.5], [10.4, 8.16, 0.5], [8.8, 8.16, 0.5]]) + face([[9.6, 9.8, 0.5], [11.4, 9.8, 0.5], [11.4, 9.96, 0.5], [9.6, 9.96, 0.5]]) + face([[8.5, 11.2, 0.5], [9.8, 11.2, 0.5], [9.8, 11.36, 0.5], [8.5, 11.36, 0.5]])} fill="#FFF3EA" />
        <Arch side="left" wall={14} from={1} z={-6} width={2.6} height={4.6} fill={CORAL[2]} />
        <Arch side="left" wall={14} from={5} z={-6} width={2.6} height={4.6} fill={CORAL[2]} />
        <Arch side="left" wall={14} from={9} z={-6} width={2.6} height={4.6} fill={CORAL[2]} />
      </svg>

      <header className="absolute inset-x-14 top-11 flex items-baseline justify-between text-[23px] leading-none" style={HEAD}>
        <b className="text-[29px] font-semibold">Tangga</b>
        <nav className="flex gap-10 font-semibold">
          <span>Rumah</span>
          <span>Menginap</span>
          <span>Denah</span>
        </nav>
      </header>
      <h1 className="absolute top-[150px] left-[52px] w-[430px] text-[104px] leading-[0.92] font-light tracking-[-0.045em]" style={HEAD}>
        Rumah yang dipanjat
      </h1>
      <p className="absolute top-[474px] left-14 w-[270px] text-[23px] leading-[1.4]" style={HEAD}>
        Tujuh kamar, tiga tangga, tidak ada lorong.
      </p>
      <p className="absolute bottom-12 left-14 px-7 pt-[21px] pb-[15px] text-[23px] leading-none font-semibold" style={{ ...HEAD, background: PLUM, color: PALE }}>
        Pilih kamar
      </p>
    </main>
  )
}
