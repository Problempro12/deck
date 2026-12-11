import { C, F, T } from '../kit/tokens'

const W = 1088
const H = 372
const BASE = 262
const K = 1.75
const BAR = 150

type Bar = { x: number; v: number; text: string; color: string; note?: string }

const BARS: Bar[] = [
  { x: 70, v: 48, text: '+48%', color: C.ochre },
  { x: 270, v: 127, text: '+127%', color: C.azurite },
  { x: 640, v: -17, text: '−17%', color: C.cinnabar },
  { x: 840, v: 0.4, text: '0%', color: C.azurite, note: 'не отличается' },
]

/** Исследование Bastani et al.: что дали две версии ChatGPT на тренировке и на экзамене. */
export function Delta() {
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Тренировка и экзамен для двух групп">
      <line x1={0} x2={W} y1={BASE} y2={BASE} stroke={C.ink} strokeWidth={2} />
      {BARS.map((b) => {
        const h = Math.abs(b.v) * K
        const y = b.v >= 0 ? BASE - h : BASE
        const labelY = b.v >= 0 ? BASE - h - 14 : BASE + h + 38
        return (
          <g key={b.x}>
            <rect x={b.x} y={y} width={BAR} height={h} fill={b.color} />
            <text x={b.x + BAR / 2} y={labelY} textAnchor="middle" fontFamily={F.display} fontWeight={600} fontSize={T.lead} fill={C.ink}>
              {b.text}
            </text>
            {b.note ? (
              <text x={b.x + BAR / 2} y={BASE + 30} textAnchor="middle" fontFamily={F.mono} fontSize={T.micro} fill={C.mute}>
                {b.note}
              </text>
            ) : null}
          </g>
        )
      })}
      <text x={265} y={H - 6} textAnchor="middle" fontFamily={F.display} fontWeight={500} fontSize={T.small} fill={C.ink}>
        Тренировочные задачи, с ИИ
      </text>
      <text x={835} y={H - 6} textAnchor="middle" fontFamily={F.display} fontWeight={500} fontSize={T.small} fill={C.ink}>
        Экзамен, без ИИ
      </text>
      <g fontFamily={F.display} fontSize={T.label} fill={C.ink}>
        <rect x={560} y={6} width={20} height={20} fill={C.ochre} />
        <text x={590} y={24}>обычный ChatGPT</text>
        <rect x={560} y={42} width={20} height={20} fill={C.azurite} />
        <text x={590} y={60}>ChatGPT-репетитор (даёт подсказки)</text>
      </g>
    </svg>
  )
}
