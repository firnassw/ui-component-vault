// Radas: the page as the front panel of a test instrument. Enamel, printed labels, knobs with real scales. Orange is
// kept for what you may press or what is happening now. The type is B612, drawn for cockpit screens.
import type { ReactNode } from 'react'

const ENAMEL = '#C4D0C8', SHADE = '#AEBDB3', INK = '#15201B', CAP = '#2C3A33', ORANGE = '#F2511B', GLOW = '#8FF3B2', GLASS = '#0B2B1D', PALE = '#EDF3EE'
const TYPE = { fontFamily: "'B612', 'Trebuchet MS', sans-serif" }

const polar = (r: number, degrees: number) => [r * Math.sin((degrees * Math.PI) / 180), -r * Math.cos((degrees * Math.PI) / 180)].map((n) => n.toFixed(1)).join(' ')
/** Scale marks from -135 to 135 degrees, with a longer one every so often. */
const marks = (count: number, long: number, inner: number, short: number, tall: number) =>
  Array.from({ length: count + 1 }, (_, i) => {
    const a = -135 + (270 * i) / count
    return `M${polar(inner, a)}L${polar(inner + (i % long ? short : tall), a)}`
  }).join('')

function Knob({ x, y, r = 40, at, label, low = '0', high = '10', hot }: { x: number; y: number; r?: number; at: number; label: string; low?: string; high?: string; hot?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={marks(20, 5, r + 9, 6, 12)} stroke={INK} strokeWidth="2.4" />
      <circle r={r} fill={INK} />
      <circle r={r * 0.72} fill={CAP} />
      <path d={`M${polar(r * 0.3, at)}L${polar(r - 3, at)}`} stroke={hot ? ORANGE : PALE} strokeWidth="6" />
      <text x={-r * 0.86} y={r + 22} textAnchor="middle" fontSize="15" fill={INK}>
        {low}
      </text>
      <text x={r * 0.86} y={r + 22} textAnchor="middle" fontSize="15" fill={INK}>
        {high}
      </text>
      <text y={r + 44} textAnchor="middle" fontSize="17" fontWeight="700" fill={INK}>
        {label}
      </text>
    </g>
  )
}
const Screw = ({ x, y, turn }: { x: number; y: number; turn: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <circle r="11" fill={SHADE} stroke={INK} strokeWidth="2" />
    <path d="M-8 0H8M0-8V8" stroke={INK} strokeWidth="3" />
  </g>
)
const Jack = ({ x, y, label, live }: { x: number; y: number; label: string; live?: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="21" fill={PALE} stroke={INK} strokeWidth="3" />
    <circle r="11" fill={INK} />
    {live && <circle r="15.5" fill="none" stroke={ORANGE} strokeWidth="5" />}
    <text y="46" textAnchor="middle" fontSize="16" fontWeight="700" fill={INK}>
      {label}
    </text>
  </g>
)
const Label = ({ className, children }: { className: string; children: ReactNode }) => <span className={`absolute ${className}`}>{children}</span>

/** Two tones a little apart, as an oscilloscope shows them. */
const WAVE = 'M' + Array.from({ length: 181 }, (_, i) => `${i * 2} ${(100 + 62 * Math.sin(i / 7.2) * Math.cos(i / 41)).toFixed(1)}`).join('L')

export default function Radas() {
  return (
    <main className="relative h-[750px] w-[1200px] overflow-hidden" style={{ ...TYPE, background: ENAMEL, color: INK }}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=B612:wght@400;700&display=swap" />
      <svg viewBox="0 0 1200 750" className="absolute inset-0" aria-hidden="true">
        <path d="M0 0H1200V750H0Z" fill="none" stroke={INK} strokeWidth="14" />
        <path d="M56 126H1144M604 150V694M56 520H580M628 452H1144" stroke={INK} strokeWidth="2.4" />
        <Screw x={34} y={34} turn={20} />
        <Screw x={1166} y={34} turn={62} />
        <Screw x={34} y={716} turn={-12} />
        <Screw x={1166} y={716} turn={40} />

        {/* The frequency dial. */}
        <g transform="translate(318 326)">
          <circle r="166" fill={PALE} stroke={INK} strokeWidth="3" />
          <path d={marks(100, 10, 132, 12, 24)} stroke={INK} strokeWidth="2.6" />
          {['20', '50', '100', '200', '440', '1k', '2k', '5k', '10k', '15k', '20k'].map((hz, i) => {
            const [x, y] = polar(112, -135 + i * 27).split(' ')
            return (
              <text key={hz} x={x} y={+y + 6} textAnchor="middle" fontSize="17" fontWeight="700" fill={INK}>
                {hz}
              </text>
            )
          })}
          <circle r="88" fill={INK} />
          <circle r="66" fill={CAP} />
          <path d={Array.from({ length: 36 }, (_, i) => `M${polar(80, i * 10)}L${polar(87, i * 10)}`).join('')} stroke={ENAMEL} strokeWidth="2.4" />
          <path d={`M${polar(26, -27)}L${polar(92, -27)}`} stroke={PALE} strokeWidth="8" />
          <path d={`M${polar(128, -27)}L${polar(162, -27)}`} stroke={ORANGE} strokeWidth="6" />
        </g>
        <text x="56" y="166" fontSize="19" fontWeight="700" fill={INK}>
          Frekuensi, Hz
        </text>

        {/* The screen. */}
        <rect x="628" y="150" width="380" height="276" rx="26" fill={INK} />
        <rect x="640" y="162" width="356" height="252" rx="18" fill={GLASS} />
        <path d="M640 225H996M640 288H996M640 351H996M711 162V414M782 162V414M853 162V414M924 162V414" stroke="#1F5A40" strokeWidth="1.8" />
        <path d={WAVE} transform="translate(638 188)" fill="none" stroke={GLOW} strokeWidth="5" strokeLinejoin="round" />
        <Knob x={1082} y={206} r={32} at={-40} label="Fokus" />
        <Knob x={1082} y={348} r={32} at={60} label="Terang" />

        <Knob x={694} y={532} at={35} label="Keras" low="-40" high="0" hot />
        <Knob x={828} y={532} at={-95} label="Bentuk" low="sinus" high="kotak" />
        <Knob x={962} y={532} at={-10} label="Getar" />
        <Knob x={1088} y={532} at={90} label="Kabur" />
        <Jack x={676} y={656} label="Masuk" />
        <Jack x={768} y={656} label="Keluar" live />

        {/* Three slide switches. */}
        {['Kiri', 'Kanan', 'Kunci'].map((name, i) => (
          <g key={name} transform={`translate(${76 + i * 92} 566)`}>
            <rect width="34" height="66" rx="5" fill={INK} />
            <rect x="5" y={i === 2 ? 35 : 5} width="24" height="26" rx="3" fill={i === 2 ? PALE : ORANGE} />
            <text x="17" y="94" textAnchor="middle" fontSize="16" fontWeight="700" fill={INK}>
              {name}
            </text>
          </g>
        ))}
        {/* The meter. */}
        <g transform="translate(352 550)">
          <rect width="228" height="126" rx="8" fill={PALE} stroke={INK} strokeWidth="3" />
          <g transform="translate(114 122)">
            <path d={`M${polar(86, -60)}A86 86 0 0 1 ${polar(86, 60)}`} fill="none" stroke={INK} strokeWidth="3" />
            <path d={`M${polar(90, 26)}A90 90 0 0 1 ${polar(90, 60)}`} fill="none" stroke={ORANGE} strokeWidth="9" />
            <path d={[-60, -40, -20, 0, 20, 40, 60].map((a) => `M${polar(86, a)}L${polar(99, a)}`).join('')} stroke={INK} strokeWidth="3" />
            <path d={`M0 0L${polar(92, 14)}`} stroke={INK} strokeWidth="4" />
          </g>
          <circle cx="114" cy="122" r="10" fill={INK} />
          <text x="22" y="110" fontSize="16" fontWeight="700" fill={INK}>
            dB
          </text>
        </g>
      </svg>

      <Label className="top-[36px] left-[72px] text-[62px] leading-none font-bold tracking-[-0.03em]">Radas</Label>
      <Label className="top-[41px] left-[300px] text-[20px] leading-[27px]">
        Pembangkit nada RG 4
        <br />
        dibuat dan ditera satu per satu
      </Label>
      <nav className="absolute top-[54px] right-[72px] flex gap-8 text-[19px] font-bold">
        <span>Alat</span>
        <span>Skema</span>
        <span>Servis</span>
      </nav>
      <span className="absolute top-[470px] left-[56px] rounded-[5px] bg-[#15201B] px-4 py-2 text-[24px] leading-none font-bold text-[#8FF3B2]">
        440,0 Hz
      </span>
      <span className="absolute right-[58px] bottom-[58px] rounded-[7px] border-[3px] border-[#15201B] bg-[#F2511B] px-7 py-4 text-[23px] leading-none font-bold text-[#15201B]">Pesan satu unit</span>
    </main>
  )
}
