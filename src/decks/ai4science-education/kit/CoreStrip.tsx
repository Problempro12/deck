import { useSlideMeta } from '../../../components/SlideMeta'
import { MINUTES, SECTIONS } from './plan'
import { C, F, T } from './tokens'

const TOP = 64
const BOTTOM = 656
const BAR_X = 40
const BAR_W = 10
const GAP = 5

/**
 * «Керн»: колонка пластов слева. Пласты — разделы лекции, метка — где мы сейчас.
 * Метры глубины равны минутам доклада, лектор видит темп.
 */
export function CoreStrip({ tone }: { tone: 'light' | 'dark' }) {
  const { index, ids } = useSlideMeta()
  const start = ids.indexOf(SECTIONS[0].first)
  if (start < 0 || index < start) return null

  const dark = tone === 'dark'
  const total = ids.length - start
  const height = BOTTOM - TOP
  const yAt = (slide: number) => TOP + ((slide - start) / total) * height

  const passed = dark ? C.azuriteSoft : C.azurite
  const future = dark ? C.graphite3 : C.chalk3
  const markerY = yAt(index + 0.5)
  const minute = MINUTES[ids[index]]

  return (
    <svg
      width={120}
      height={720}
      viewBox="0 0 120 720"
      aria-hidden="true"
      style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}
    >
      {SECTIONS.map((section, k) => {
        const a = ids.indexOf(section.first)
        const b = k + 1 < SECTIONS.length ? ids.indexOf(SECTIONS[k + 1].first) : ids.length
        const y0 = yAt(a) + (k === 0 ? 0 : GAP / 2)
        const y1 = yAt(b) - (k === SECTIONS.length - 1 ? 0 : GAP / 2)
        const split = Math.min(Math.max(markerY, y0), y1)
        return (
          <g key={section.key}>
            <rect x={BAR_X} y={y0} width={BAR_W} height={y1 - y0} rx={2} fill={future} />
            {split > y0 ? (
              <rect x={BAR_X} y={y0} width={BAR_W} height={split - y0} rx={2} fill={passed} />
            ) : null}
          </g>
        )
      })}
      <rect
        x={BAR_X - 8}
        y={markerY - 1.5}
        width={BAR_W + 16}
        height={3}
        fill={dark ? C.onDark : C.ink}
      />
      {minute !== undefined ? (
        <text
          x={BAR_X + BAR_W + 12}
          y={markerY + 6}
          fontFamily={F.mono}
          fontSize={T.micro}
          fill={dark ? C.onDarkMute : C.mute}
        >
          {minute}′
        </text>
      ) : null}
    </svg>
  )
}
