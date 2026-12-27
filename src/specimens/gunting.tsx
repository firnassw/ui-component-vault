// Gunting: painted paper, cut freehand and pinned next to each other. No outlines, no shadows, no gradients: a shape
// is one colour on another, and the page is the arrangement. For a children's library, so the text is set in Andika.
const COBALT = '#1D36C4', ROSE = '#F0408A', ORANGE = '#FF7B1C', LEAF = '#0F8F57', LILAC = '#D3C2FA', PAPER = '#FBF7FF', NIGHT = '#16113A'
const HEAD = { fontFamily: "'Londrina Solid', Impact, sans-serif" }
const BODY = { fontFamily: "'Andika', 'Trebuchet MS', sans-serif" }

/** A frond of seaweed: fingers on both sides of a bent stem, a little uneven, as scissors leave them. */
function frond(length: number, fingers: number, reach: number, bend: number, seed: number) {
  let state = seed
  const wobble = () => ((state = (state * 48271) % 2147483647) / 2147483647 - 0.5) * 2
  const stem = (t: number) => [bend * Math.sin(t * Math.PI), -length * t]
  const sides = [1, -1].map((side) => {
    const points: string[] = []
    for (let i = 0; i < fingers; i++) {
      const t = (i + 0.5) / fingers
      const size = reach * (0.62 + 0.5 * Math.sin(Math.PI * Math.min(1, t * 1.05 + 0.08))) * (1 + wobble() * 0.13)
      const thick = (length / fingers) * 0.36
      const [x, y] = stem(t)
      const root = side * 9
      const [tx, ty] = [x + side * size, y - size * 0.42 + wobble() * 7]
      points.push(`${x + root} ${y + thick * 1.25}`, `Q${x + side * size * 0.6} ${y + thick * 0.7} ${tx - side * 3} ${ty + thick * 0.9}`, `Q${tx + side * thick * 1.1} ${ty - thick * 0.3} ${tx - side * thick * 0.5} ${ty - thick * 1.05}`, `Q${x + side * size * 0.45} ${y - thick * 1.15} ${x + root} ${y - thick * 0.95}`)
    }
    return points
  })
  const [ex, ey] = stem(1)
  // Up the right side, round the tip, and the left side back down.
  const up = sides[0].join('L').replaceAll('LQ', 'Q')
  const down: string[] = []
  for (let i = fingers - 1; i >= 0; i--) {
    const [a, b, c, d] = sides[1].slice(i * 4, i * 4 + 4).map((part) => part.replace('Q', '').split(' ').map(Number))
    down.push(`L${d[2]} ${d[3]}`, `Q${d[0]} ${d[1]} ${c[2]} ${c[3]}`, `Q${c[0]} ${c[1]} ${b[2]} ${b[3]}`, `Q${b[0]} ${b[1]} ${a[0]} ${a[1]}`)
  }
  return `M-8 26L10 24L${up}Q${ex + 12} ${ey - 34} ${ex} ${ey - 40}Q${ex - 14} ${ey - 30} ${ex - 9} ${ey + 6}${down.join('')}Z`
}
const Frond = ({ x, y, turn = 0, scale = 1, fill, shape }: { x: number; y: number; turn?: number; scale?: number; fill: string; shape: string }) => <path d={shape} fill={fill} transform={`translate(${x} ${y}) rotate(${turn}) scale(${scale})`} />

const TALL = frond(300, 6, 92, 26, 11), WIDE = frond(210, 5, 104, -18, 29), SMALL = frond(150, 4, 66, 14, 47)
const BIRD = 'M4 62C38 58 58 40 72 22C84 6 108 2 124 12L150 18L128 28C124 46 116 58 104 68C132 74 168 66 204 40C196 84 158 116 112 114C84 138 52 146 22 140C46 128 60 116 68 102C40 100 18 86 4 62Z'
const SUN = 'M100 0L116 48L158 18L148 70L200 66L160 100L204 128L152 134L166 186L120 156L104 206L84 158L38 184L52 134L0 126L42 98L2 60L56 66L44 16L86 46Z'

export default function Gunting() {
  return (
    <main className="relative h-[750px] w-[1200px] overflow-hidden" style={{ ...BODY, background: PAPER, color: NIGHT }}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=Londrina+Solid:wght@400;900&display=swap" />
      <svg viewBox="0 0 1200 750" className="absolute inset-0" aria-hidden="true">
        {/* Sheets, none of them quite square. */}
        <path d="M0 0H392L386 372L0 380Z" fill={ROSE} />
        <path d="M398 0H690L694 250L394 246Z" fill={LEAF} />
        <path d="M698 0H1200V318L704 324Z" fill={COBALT} />
        <path d="M0 388L270 384L266 750H0Z" fill={ORANGE} />
        <path d="M274 382L384 380L390 254L694 258L698 332L1200 326V560L276 568Z" fill={LILAC} />
        <path d="M274 576L640 573L636 750H272Z" fill={NIGHT} />
        <path d="M648 573L914 571L918 750H644Z" fill={ROSE} />
        <path d="M924 571L1200 568V750H926Z" fill={LEAF} />

        <Frond x={118} y={350} turn={-10} shape={TALL} fill={PAPER} />
        <Frond x={288} y={354} turn={9} scale={0.92} shape={TALL} fill={COBALT} />
        <Frond x={545} y={226} turn={2} scale={0.94} shape={WIDE} fill={LILAC} />
        <path d={SUN} transform="translate(938 44) scale(1.12)" fill={ORANGE} />
        <path d={BIRD} transform="translate(730 96) scale(0.98) rotate(-6 100 70)" fill={PAPER} />
        <Frond x={92} y={734} turn={-7} scale={1.1} shape={WIDE} fill={NIGHT} />
        <Frond x={186} y={742} turn={8} scale={0.98} shape={WIDE} fill={PAPER} />
        <Frond x={738} y={746} turn={-14} shape={SMALL} fill={PAPER} />
        <Frond x={842} y={746} turn={13} scale={0.94} shape={SMALL} fill={COBALT} />
        <path d={BIRD} transform="translate(950 584) scale(1.08) rotate(5 100 70)" fill={ORANGE} />
      </svg>

      <h1 className="absolute top-[352px] left-[414px] text-[182px] leading-none whitespace-nowrap font-black tracking-[-0.01em]" style={{ ...HEAD, color: COBALT }}>
        Kebun Baca
      </h1>
      <p className="absolute top-[272px] left-[420px] w-[262px] text-[21px] leading-[1.25] font-bold">Perpustakaan untuk yang baru bisa mengeja</p>
      <div className="absolute top-[606px] left-[338px] w-[290px] text-[#FBF7FF]">
        <p className="text-[39px] leading-none" style={HEAD}>
          Sabtu, jam cerita
        </p>
        <p className="mt-3 text-[20px] leading-[1.3]">Datang saja. Bawa bantal, bukunya dari kami.</p>
      </div>
    </main>
  )
}
