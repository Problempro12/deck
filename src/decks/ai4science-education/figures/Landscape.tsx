import { useMemo } from 'react'
import { contourPaths } from '../kit/isolines'
import { C, F, T } from '../kit/tokens'

const W = 600
const H = 440

function blob(u: number, v: number, cx: number, cy: number, s: number, a: number) {
  const dx = u - cx
  const dy = v - cy
  return a * Math.exp(-(dx * dx + dy * dy) / (s * s))
}

/** Условная карта поиска: высота — устойчивость фермента. Схема, не данные статьи. */
function field(u: number, v: number) {
  return (
    blob(u, v, 0.72, 0.34, 0.2, 1) +
    blob(u, v, 0.22, 0.72, 0.17, 0.55) +
    blob(u, v, 0.36, 0.2, 0.13, 0.38) +
    blob(u, v, 0.86, 0.86, 0.14, 0.3)
  )
}

const PEAK = { x: 0.72 * W, y: 0.34 * H }

const AGENTS = [
  { id: 1, from: [60, 380], via: [230, 390], dx: -8, dy: 26 },
  { id: 2, from: [90, 90], via: [260, 60], dx: -12, dy: -14 },
  { id: 3, from: [520, 410], via: [560, 260], dx: -88, dy: -16 },
  { id: 4, from: [300, 230], via: [330, 330], dx: -26, dy: 6 },
] as const

export function Landscape() {
  const paths = useMemo(() => contourPaths(field, { width: W, height: H, cols: 110, levels: 12 }), [])
  return (
    <svg width={W} height={H + 34} viewBox={`0 0 ${W} ${H + 34}`} role="img" aria-label="Схема: четыре агента поднимаются к одному пику">
      <rect width={W} height={H} rx={6} fill={C.chalk2} />
      <g fill="none" stroke={C.azurite} strokeOpacity={0.42} strokeWidth={1.6}>
        {paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      {AGENTS.map((a) => (
        <g key={a.id}>
          <path
            d={`M${a.from[0]} ${a.from[1]} Q${a.via[0]} ${a.via[1]} ${PEAK.x} ${PEAK.y}`}
            fill="none"
            stroke={C.ochre}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <circle cx={a.from[0]} cy={a.from[1]} r={9} fill={C.ochre} stroke={C.chalk2} strokeWidth={3} />
          <text
            x={a.from[0] + a.dx}
            y={a.from[1] + a.dy}
            fontFamily={F.mono}
            fontSize={T.micro}
            fill={C.ochreInk}
          >
            агент {a.id}
          </text>
        </g>
      ))}
      <circle cx={PEAK.x} cy={PEAK.y} r={13} fill={C.malachite} stroke={C.chalk2} strokeWidth={4} />
      <text x={PEAK.x - 30} y={PEAK.y - 24} fontFamily={F.display} fontWeight={600} fontSize={T.label} fill={C.ink}>
        общий пик
      </text>
      <text x={0} y={H + 26} fontFamily={F.mono} fontSize={T.micro} fill={C.mute}>
        схема: условная карта поиска, а не данные статьи
      </text>
    </svg>
  )
}
