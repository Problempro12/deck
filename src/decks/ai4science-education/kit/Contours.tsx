import { useMemo } from 'react'
import { backdropPaths } from './isolines'
import { C, CANVAS } from './tokens'

type Props = {
  variant: 'a' | 'b' | 'c'
  tone: 'light' | 'dark'
  strength?: number
}

/** Изолинии как фон раздела. Только на «глубоких» слайдах, никогда под плотным текстом. */
export function Contours({ variant, tone, strength = 1 }: Props) {
  const paths = useMemo(() => backdropPaths(variant, CANVAS.width, CANVAS.height), [variant])
  const dark = tone === 'dark'
  return (
    <svg
      width={CANVAS.width}
      height={CANVAS.height}
      viewBox={`0 0 ${CANVAS.width} ${CANVAS.height}`}
      aria-hidden="true"
      style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}
    >
      <g
        fill="none"
        stroke={dark ? '#9CC7D6' : C.azurite}
        strokeOpacity={(dark ? 0.16 : 0.09) * strength}
        strokeWidth={1.5}
        strokeLinejoin="round"
      >
        {paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  )
}
