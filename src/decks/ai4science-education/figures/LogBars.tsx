import { C, F, T } from '../kit/tokens'

export type LogRow = {
  label: string
  value: number
  /** Подпись в конце столбца, например «214 млн» */
  text: string
  color: string
}

type Props = {
  rows: LogRow[]
  /** Показатели степени десяти на краях оси */
  minExp: number
  maxExp: number
  width?: number
  labelWidth?: number
  rowHeight?: number
  dark?: boolean
}

/** Столбцы в логарифмической шкале с подписями прямо на столбцах и осью по степеням десяти. */
export function LogBars({
  rows,
  minExp,
  maxExp,
  width = 1040,
  labelWidth = 330,
  rowHeight = 84,
  dark = false,
}: Props) {
  const plot = width - labelWidth - 150
  const axisY = rows.length * rowHeight + 18
  const height = axisY + 48
  const grid = dark ? 'rgb(255 255 255 / 0.12)' : 'rgb(15 26 33 / 0.12)'
  const text = dark ? C.onDark : C.ink
  const mute = dark ? C.onDarkMute : C.mute
  const x = (v: number) => labelWidth + ((Math.log10(v) - minExp) / (maxExp - minExp)) * plot

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img">
      {Array.from({ length: maxExp - minExp + 1 }, (_, k) => {
        const exp = minExp + k
        const gx = labelWidth + (k / (maxExp - minExp)) * plot
        return (
          <g key={exp}>
            <line x1={gx} x2={gx} y1={0} y2={axisY} stroke={grid} strokeWidth={1.5} />
            <text x={gx} y={axisY + 34} textAnchor="middle" fontFamily={F.mono} fontSize={T.micro + 2} fill={mute}>
              10
              <tspan dy={-9} fontSize={T.micro}>
                {exp}
              </tspan>
            </text>
          </g>
        )
      })}
      {rows.map((row, i) => {
        const y = i * rowHeight
        const end = x(row.value)
        return (
          <g key={row.label}>
            <text x={0} y={y + rowHeight / 2 + 9} fontFamily={F.display} fontSize={T.small} fill={text}>
              {row.label}
            </text>
            <rect x={labelWidth} y={y + 14} width={Math.max(end - labelWidth, 2)} height={rowHeight - 28} rx={3} fill={row.color} />
            <text
              x={end + 14}
              y={y + rowHeight / 2 + 10}
              fontFamily={F.display}
              fontWeight={600}
              fontSize={T.lead}
              fill={text}
            >
              {row.text}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
