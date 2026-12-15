import logoIvory from '../../../assets/images/logo-ivory.png'
import type { Process, Station } from './processes'

/*
 * The production line, drawn as one SVG (viewBox 480 x 320). Moving parts use CSS animations
 * (classes f-*, in index.css) so the whole scene can be paused at once.
 *
 * Geometry the page relies on: the cord leaves the output tower at (456, 71).
 */

const GOLD_LIGHT = '#f2c77e'
const STATION_X = [82, 166, 250, 334]
const sans = 'Jost, system-ui, sans-serif'

function Cabinet({ x }: { x: number }) {
  return <rect x={x} y={104} width={74} height={104} rx={10} fill="url(#fm-cab)" stroke={GOLD_LIGHT} strokeOpacity={0.45} />
}

function StationArt({ s, x }: { s: Station; x: number }) {
  const cx = x + 37
  const ink = s.ink ?? '#0b1660'
  switch (s.kind) {
    case 'roller':
      return (
        <g>
          <rect x={x + 10} y={96} width={54} height={10} rx={3} fill={ink} />
          <rect x={x + 12} y={97} width={50} height={2.5} rx={1.2} fill="#fff" opacity={0.3} />
          <Cabinet x={x} />
          <circle cx={cx} cy={140} r={21} fill="#081433" stroke={ink === '#1f1c19' ? '#59606e' : ink} strokeWidth={3} />
          <g className="f-spin">
            <circle cx={cx} cy={140} r={13} fill="url(#fm-steel)" />
            <path d={`M${cx - 13} 140H${cx + 13}M${cx} 127V153`} stroke="#5b6475" strokeWidth={2} />
          </g>
          <circle cx={cx} cy={140} r={4} fill={ink === '#1f1c19' ? '#c9973a' : ink} />
          <circle cx={cx} cy={182} r={13} fill="#e9e1d3" stroke="#a79f92" strokeWidth={2} />
          <g className="f-spin f-rev">
            <circle cx={cx} cy={182} r={9} fill="none" />
            <path d={`M${cx - 9} 182H${cx + 9}M${cx} 173V191`} stroke="#a79f92" strokeWidth={2} />
          </g>
        </g>
      )
    case 'loom':
      return (
        <g>
          <Cabinet x={x} />
          <rect x={x + 8} y={112} width={58} height={66} rx={4} fill="#081433" />
          {Array.from({ length: 9 }, (_, i) => (
            <line key={i} x1={x + 13 + i * 6} x2={x + 13 + i * 6} y1={116} y2={176} stroke={i % 2 ? '#f4f0e9' : ink === '#0b1660' ? '#5b6fd0' : ink} strokeWidth={1.4} opacity={0.9} />
          ))}
          <g className="f-heddle">
            <rect x={x + 6} y={126} width={62} height={4} rx={2} fill="url(#fm-gold)" />
          </g>
          <g className="f-shuttle">
            <rect x={x + 10} y={152} width={18} height={7} rx={3.5} fill="url(#fm-gold)" />
          </g>
          <rect x={x + 12} y={180} width={50} height={14} fill={ink === '#0b1660' ? '#1a2f7a' : ink} />
          <path d={`M${x + 12} 184H${x + 62}M${x + 12} 188H${x + 62}`} stroke="#fff" strokeOpacity={0.18} />
          <rect x={x + 8} y={195} width={58} height={4} rx={2} fill="url(#fm-steel)" />
        </g>
      )
    case 'cutter':
      return (
        <g>
          <Cabinet x={x} />
          <circle cx={x + 62} cy={114} r={2.5} fill="#5fd38a" className="f-blink" />
          <rect x={x + 30} y={110} width={14} height={18} fill="#22386e" />
          <g className="f-press">
            <rect x={x + 14} y={124} width={46} height={24} rx={4} fill="#22386e" stroke={GOLD_LIGHT} strokeOpacity={0.5} />
            <path d={`M${x + 14} 148h46l-6 10h-34z`} fill="url(#fm-steel)" />
          </g>
          <rect x={x + 10} y={180} width={54} height={9} rx={2} fill="#e9e1d3" />
          <rect x={x + 16} y={174} width={14} height={6} fill="#f7f2e8" stroke="#c9c3b2" strokeWidth={0.6} />
          <rect x={x + 44} y={174} width={14} height={6} fill="#f7f2e8" stroke="#c9c3b2" strokeWidth={0.6} />
        </g>
      )
    case 'foil':
    case 'press':
    case 'punch': {
      const foil = s.kind === 'foil'
      return (
        <g>
          <Cabinet x={x} />
          {foil ? (
            <>
              <line x1={x + 16} x2={x + 58} y1={124} y2={124} stroke="url(#fm-gold)" strokeWidth={2.5} />
              <g className="f-spin">
                <circle cx={x + 16} cy={116} r={8} fill="url(#fm-gold)" />
                <path d={`M${x + 10} 116h12`} stroke="#8a6418" strokeWidth={1.4} />
              </g>
              <g className="f-spin f-rev">
                <circle cx={x + 58} cy={116} r={8} fill="url(#fm-gold)" />
                <path d={`M${x + 52} 116h12`} stroke="#8a6418" strokeWidth={1.4} />
              </g>
            </>
          ) : (
            <circle cx={x + 62} cy={114} r={2.5} fill="#f2c77e" className="f-blink" />
          )}
          <rect x={x + 31} y={112} width={12} height={22} fill="#22386e" />
          <g className="f-press">
            <rect x={x + 12} y={130} width={50} height={22} rx={3} fill="#22386e" stroke={GOLD_LIGHT} strokeOpacity={0.5} />
            {s.kind === 'punch' ? (
              <>
                <rect x={x + 24} y={152} width={5} height={7} fill="url(#fm-steel)" />
                <rect x={x + 45} y={152} width={5} height={7} fill="url(#fm-steel)" />
              </>
            ) : (
              <rect x={x + 18} y={152} width={38} height={6} fill={foil ? 'url(#fm-gold)' : 'url(#fm-steel)'} />
            )}
          </g>
          <rect x={x + 10} y={178} width={54} height={10} rx={2} fill="#e9e1d3" />
          {s.kind === 'punch' && (
            <>
              <circle cx={x + 26.5} cy={183} r={2} fill="#081433" />
              <circle cx={x + 47.5} cy={183} r={2} fill="#081433" />
            </>
          )}
        </g>
      )
    }
    case 'dryer':
      return (
        <g>
          {[-12, 0, 12].map((d, i) => (
            <circle key={d} cx={cx + d} cy={98} r={5 + (i % 2) * 2} fill="#efe9df" className="f-puff" style={{ animationDelay: `${i * -0.9}s` }} />
          ))}
          <Cabinet x={x} />
          <rect x={x + 10} y={116} width={54} height={66} rx={4} fill="#2a0c0c" />
          <rect x={x + 10} y={116} width={54} height={66} rx={4} fill="url(#fm-heat)" className="f-glow" />
          {Array.from({ length: 7 }, (_, i) => (
            <line key={i} x1={x + 12} x2={x + 62} y1={122 + i * 8.5} y2={122 + i * 8.5} stroke="#000" strokeOpacity={0.35} strokeWidth={1.4} />
          ))}
          <text x={cx} y={196} textAnchor="middle" fontFamily={sans} fontSize={7} letterSpacing={1.6} fill={GOLD_LIGHT}>
            CURE
          </text>
        </g>
      )
    case 'encoder':
      return (
        <g>
          <Cabinet x={x} />
          <rect x={x + 10} y={116} width={54} height={66} rx={4} fill="#081433" />
          <g className="f-wave">
            <circle cx={cx} cy={149} r={22} fill="none" stroke={GOLD_LIGHT} strokeWidth={1.2} />
          </g>
          <g className="f-wave" style={{ animationDelay: '-0.8s' }}>
            <circle cx={cx} cy={149} r={22} fill="none" stroke={GOLD_LIGHT} strokeWidth={1.2} />
          </g>
          <rect x={cx - 11} y={138} width={22} height={22} rx={2} fill="url(#fm-gold)" />
          <path d={`M${cx - 15} 143h4M${cx - 15} 149h4M${cx - 15} 155h4M${cx + 11} 143h4M${cx + 11} 149h4M${cx + 11} 155h4`} stroke="#a7aeb8" strokeWidth={1.4} />
          <circle cx={x + 58} cy={122} r={2.5} fill="#5fd38a" className="f-blink" />
          <text x={cx} y={196} textAnchor="middle" fontFamily={sans} fontSize={7} letterSpacing={1.6} fill={GOLD_LIGHT}>
            ENCODE
          </text>
        </g>
      )
    case 'scanner':
      return (
        <g>
          <Cabinet x={x} />
          <rect x={x + 10} y={116} width={54} height={66} rx={4} fill="#081433" />
          <rect x={x + 22} y={124} width={30} height={50} rx={2} fill="#f7f2e8" />
          <path d={`M${x + 28} 160h18M${x + 28} 164h18M${x + 28} 168h12`} stroke="#1f1c19" strokeWidth={1.6} strokeDasharray="1.5 1" />
          <g className="f-scan">
            <rect x={x + 12} y={122} width={50} height={2} fill="#ff4b3e" opacity={0.9} />
            <rect x={x + 12} y={119} width={50} height={8} fill="#ff4b3e" opacity={0.15} />
          </g>
          <circle cx={x + 58} cy={110} r={2.5} fill="#5fd38a" className="f-blink" />
          <text x={cx} y={196} textAnchor="middle" fontFamily={sans} fontSize={7} letterSpacing={1.6} fill={GOLD_LIGHT}>
            VERIFY
          </text>
        </g>
      )
    case 'folder':
      return (
        <g>
          <Cabinet x={x} />
          <rect x={x + 31} y={112} width={12} height={16} fill="#22386e" />
          <g className="f-press">
            <rect x={x + 22} y={126} width={30} height={14} rx={3} fill="#22386e" stroke={GOLD_LIGHT} strokeOpacity={0.5} />
          </g>
          <rect x={x + 10} y={176} width={28} height={6} fill="#c39e6d" />
          <g className="f-fold">
            <rect x={x + 38} y={176} width={26} height={6} fill="#d8b98c" />
          </g>
          <rect x={x + 10} y={182} width={54} height={8} rx={2} fill="#e9e1d3" />
        </g>
      )
  }
}

function Feed({ p }: { p: Process }) {
  const c = p.feed.colours
  if (p.feed.kind === 'cones')
    return (
      <g>
        {[
          [16, 226],
          [44, 226],
          [16, 262],
          [44, 262],
        ].map(([fx, fy], i) => (
          <path key={i} d={`M${fx + 4} ${fy - 22} C 52 ${fy - 40} 60 ${214} 76 ${214}`} stroke={c[i % c.length]} strokeWidth={0.9} fill="none" className="f-thread" />
        ))}
        <rect x={6} y={228} width={52} height={4} rx={1} fill="#7d8594" />
        <rect x={6} y={264} width={52} height={4} rx={1} fill="#7d8594" />
        <rect x={8} y={228} width={3} height={68} fill="#7d8594" />
        <rect x={53} y={228} width={3} height={68} fill="#7d8594" />
        {[
          [16, 226],
          [44, 226],
          [16, 262],
          [44, 262],
        ].map(([fx, fy], i) => (
          <g key={i}>
            <path d={`M${fx - 9} ${fy} L${fx - 4} ${fy - 22} H${fx + 4} L${fx + 9} ${fy} Z`} fill={c[i % c.length]} stroke="#000" strokeOpacity={0.15} />
            <path d={`M${fx - 7} ${fy - 6}H${fx + 7}M${fx - 6} ${fy - 12}H${fx + 6}`} stroke="#000" strokeOpacity={0.12} />
          </g>
        ))}
      </g>
    )
  if (p.feed.kind === 'roll')
    return (
      <g>
        <path d="M32 252 L22 296 M32 252 L42 296" stroke="#1f2a44" strokeWidth={3} />
        <path d="M50 262 C 60 250 66 230 80 218" stroke={c[0]} strokeWidth={4} fill="none" />
        <path d="M50 262 C 60 250 66 230 80 218" stroke="#c9c3b2" strokeWidth={4} fill="none" strokeDasharray="2 8" className="f-thread" />
        <circle cx={32} cy={252} r={22} fill={c[0]} stroke="#c9c3b2" strokeWidth={1.2} />
        <circle cx={32} cy={252} r={16} fill="none" stroke="#000" strokeOpacity={0.06} />
        <g className="f-spin">
          <circle cx={32} cy={252} r={7} fill="#8b6a3a" />
          <path d="M26 252h12M32 246v12" stroke="#5c4422" strokeWidth={1.4} />
        </g>
      </g>
    )
  return (
    <g>
      <rect x={6} y={288} width={52} height={6} rx={2} fill="#7d8594" />
      <circle cx={14} cy={297} r={3.5} fill="#7d8594" />
      <circle cx={50} cy={297} r={3.5} fill="#7d8594" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={9} y={284 - i * 4} width={46} height={3.6} fill={c[i % c.length]} stroke="#000" strokeOpacity={0.1} strokeWidth={0.6} />
      ))}
      <rect x={9} y={236} width={46} height={3.6} fill={c[0]} stroke="#000" strokeOpacity={0.1} strokeWidth={0.6} className="f-feed" />
    </g>
  )
}

export function Machine({ process: p, stage, lineNo }: { process: Process; stage: number; lineNo: number }) {
  return (
    <svg viewBox="0 0 480 320" className="block h-full w-auto overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="fm-cab" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a5694" />
          <stop offset="0.45" stopColor="#223b78" />
          <stop offset="1" stopColor="#15285c" />
        </linearGradient>
        <linearGradient id="fm-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c4684" />
          <stop offset="0.5" stopColor="#1a2f68" />
          <stop offset="1" stopColor="#111f4c" />
        </linearGradient>
        <linearGradient id="fm-steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eef0f4" />
          <stop offset="0.5" stopColor="#9aa3b1" />
          <stop offset="1" stopColor="#dfe3ea" />
        </linearGradient>
        <linearGradient id="fm-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fde3ab" />
          <stop offset="0.45" stopColor="#e3ac52" />
          <stop offset="1" stopColor="#b8771f" />
        </linearGradient>
        <linearGradient id="fm-heat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2c77e" />
          <stop offset="0.6" stopColor="#e0662a" />
          <stop offset="1" stopColor="#b90c10" />
        </linearGradient>
      </defs>

      {/* Floor shadow */}
      <ellipse cx={240} cy={300} rx={236} ry={8} fill="#5f4a2e" opacity={0.14} />

      <Feed p={p} />

      {/* Control console */}
      <rect x={37} y={164} width={4} height={70} fill="#7d8594" />
      <rect x={14} y={118} width={50} height={46} rx={6} fill="#f6f1e8" stroke="#cdbb98" />
      <rect x={19} y={123} width={30} height={20} rx={2} fill="#1d3a35" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={22 + i * 5} y={128} width={3} height={13} fill="#5fd38a" className="f-bar" style={{ animationDelay: `${i * -0.23}s` }} />
      ))}
      <circle cx={56} cy={128} r={3} fill="#b90c10" />
      <circle cx={56} cy={138} r={3} fill={GOLD_LIGHT} />
      <circle cx={30} cy={154} r={4} fill="url(#fm-steel)" />
      <rect x={40} y={151} width={18} height={5} rx={2.5} fill="#e3ac52" />

      {/* Signal tower */}
      <rect x={117} y={84} width={3} height={22} fill="#7d8594" />
      <rect x={112} y={56} width={13} height={9} rx={2} fill="#b90c10" opacity={0.55} />
      <rect x={112} y={66} width={13} height={9} rx={2} fill="#e3ac52" opacity={0.55} />
      <rect x={112} y={76} width={13} height={9} rx={2} fill="#5fd38a" className="f-blink" />

      {/* "Now making" board */}
      <rect x={190} y={60} width={3} height={46} fill="#7d8594" />
      <rect x={290} y={60} width={3} height={46} fill="#7d8594" />
      <rect x={146} y={16} width={186} height={46} rx={8} fill="#fbf8f2" stroke="#c9973a" strokeOpacity={0.8} />
      <text x={160} y={32} fontFamily={sans} fontSize={7.5} fontWeight={500} letterSpacing={1.8} fill="#a87a2a">
        NOW MAKING
      </text>
      <text x={160} y={52} fontFamily={sans} fontSize={15} fontWeight={500} letterSpacing={1.4} fill="#0b1660">
        {p.making.toUpperCase()}
      </text>
      <circle cx={318} cy={29} r={3.2} fill="#5fd38a" className="f-blink" />

      {/* Brand flag */}
      <rect x={375} y={90} width={3} height={16} fill="#7d8594" />
      <rect x={344} y={64} width={66} height={28} rx={4} fill="#b90c10" />
      <image href={logoIvory} x={348} y={67} width={58} height={22} preserveAspectRatio="xMidYMid meet" />

      {/* Body */}
      <rect x={88} y={284} width={10} height={12} fill="#7d8594" />
      <rect x={394} y={284} width={10} height={12} fill="#7d8594" />
      <rect x={70} y={202} width={352} height={84} rx={8} fill="url(#fm-body)" />
      <rect x={70} y={202} width={352} height={6} rx={3} fill="#ffffff" opacity={0.12} />
      <rect x={70} y={238} width={352} height={5} fill="url(#fm-gold)" />
      <text x={90} y={268} fontFamily={sans} fontSize={8.5} fontWeight={500} letterSpacing={2.2} fill={GOLD_LIGHT}>
        AIDMA · LINE {String(lineNo).padStart(2, '0')}
      </text>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={232 + i * 12} cy={265} r={3} fill={i === stage ? '#5fd38a' : '#22386e'} />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={330 + i * 14} y={250} width={8} height={22} rx={2} fill="#000" opacity={0.25} />
      ))}

      {/* Conveyor */}
      <rect x={80} y={212} width={334} height={14} rx={7} fill="#030a1e" />
      <line x1={86} x2={408} y1={219} y2={219} stroke="#e8cfae" strokeOpacity={0.5} strokeWidth={1.5} strokeDasharray="6 6" className="f-belt" />
      <g className="f-spin">
        <circle cx={86} cy={219} r={5.5} fill="url(#fm-steel)" />
        <path d="M81 219h10" stroke="#5b6475" />
      </g>
      <g className="f-spin">
        <circle cx={408} cy={219} r={5.5} fill="url(#fm-steel)" />
        <path d="M403 219h10" stroke="#5b6475" />
      </g>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={92} y={206} width={18} height={6} rx={1} fill={p.blank} stroke="#000" strokeOpacity={0.2} strokeWidth={0.6} className="f-blank" style={{ animationDelay: `${i * -1.1}s` }} />
      ))}

      {/* Stations */}
      <g key={p.id} className="f-swap">
        {p.stations.map((s, i) => (
          <StationArt key={i} s={s} x={STATION_X[i]} />
        ))}
      </g>

      {/* Output tower: the cord leaves through the slot */}
      <rect x={416} y={46} width={40} height={244} rx={8} fill="url(#fm-cab)" stroke={GOLD_LIGHT} strokeOpacity={0.45} />
      <rect x={438} y={63} width={20} height={16} rx={3} fill="#030a1e" />
      <g className="f-spin">
        <circle cx={447} cy={71} r={5} fill="url(#fm-gold)" />
        <path d="M443 71h8" stroke="#8a6418" />
      </g>
      <line x1={447} x2={480} y1={71} y2={71} stroke="#c9a25e" strokeWidth={1.6} />
      <circle cx={434} cy={122} r={10} fill="url(#fm-steel)" />
      <g className="f-needle">
        <line x1={434} y1={122} x2={434} y2={114} stroke="#b90c10" strokeWidth={1.4} />
      </g>
      <circle cx={434} cy={122} r={1.6} fill="#1f1c19" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={426} y={160 + i * 12} width={16} height={4} rx={2} fill="#000" opacity={0.25} />
      ))}
    </svg>
  )
}
