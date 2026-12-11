import type { CSSProperties, ReactNode } from 'react'
import { C, F, T } from '../kit/tokens'

const COLS = 12
const CELL = 50
const R = 17
const TOTAL = 58
const DELAY = 2.8

type State = 'ok' | 'unsure' | 'removed' | 'fail'

/** Что опубликовали в 2023 году */
function before(i: number): State {
  return i < 41 ? 'ok' : 'fail'
}

/** Что осталось после поправки Nature от 19 января 2026 */
function after(i: number): State {
  if (i < 36) return 'ok'
  if (i < 40) return 'unsure'
  if (i === 40) return 'removed'
  return 'fail'
}

export const DOT_CSS = `
.dg-out{animation:dgOut .7s ease both}
.dg-in{animation:dgIn .7s ease both;opacity:0}
@keyframes dgOut{to{opacity:0}}
@keyframes dgIn{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion: reduce){
  .dg-out{animation:none;opacity:0}
  .dg-in{animation:none;opacity:1}
}
`

/** 58 целей A-Lab. Через пару секунд поправка Nature меняет цвет пяти точек. */
export function DotGrid({ dark = false }: { dark?: boolean }) {
  const ok = dark ? C.malachiteSoft : C.malachite
  const fail = dark ? '#2D4651' : C.chalk3
  const ring = dark ? C.onDarkMute : C.mute
  const w = COLS * CELL
  const h = Math.ceil(TOTAL / COLS) * CELL

  const pos = (i: number) => ({
    cx: (i % COLS) * CELL + CELL / 2,
    cy: Math.floor(i / COLS) * CELL + CELL / 2,
  })

  const draw = (state: State, cx: number, cy: number, key: string, className?: string, delay?: number) => {
    const style = delay === undefined ? undefined : { animationDelay: `${delay}s` }
    if (state === 'ok') return <circle key={key} className={className} style={style} cx={cx} cy={cy} r={R} fill={ok} />
    if (state === 'fail') return <circle key={key} className={className} style={style} cx={cx} cy={cy} r={R} fill={fail} />
    if (state === 'unsure')
      return <circle key={key} className={className} style={style} cx={cx} cy={cy} r={R} fill="url(#dg-hatch)" stroke={C.ochre} strokeWidth={2.5} />
    return (
      <circle
        key={key}
        className={className}
        style={style}
        cx={cx}
        cy={cy}
        r={R - 1.5}
        fill="none"
        stroke={ring}
        strokeWidth={2.5}
        strokeDasharray="5 5"
      />
    )
  }

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label="58 целей A-Lab: 41 получено, после поправки 36 подтверждено">
      <defs>
        <pattern id="dg-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill={C.ochre} />
          <line x1="0" y1="0" x2="0" y2="8" stroke={dark ? C.graphite : C.chalk} strokeWidth="3" />
        </pattern>
      </defs>
      <style>{DOT_CSS}</style>
      {Array.from({ length: TOTAL }, (_, i) => {
        const { cx, cy } = pos(i)
        const a = before(i)
        const b = after(i)
        if (a === b) return draw(a, cx, cy, `d${i}`)
        const delay = DELAY + (i - 36) * 0.16
        return (
          <g key={`d${i}`}>
            {draw(a, cx, cy, `a${i}`, 'dg-out', delay)}
            {draw(b, cx, cy, `b${i}`, 'dg-in', delay)}
          </g>
        )
      })}
    </svg>
  )
}

/** Подпись-счётчик: «41 из 58» плавно меняется на «36 из 57». */
export function CorrectionCounter({ dark = false }: { dark?: boolean }) {
  const col = dark ? C.onDark : C.ink
  const base = {
    position: 'absolute' as const,
    left: 0,
    top: 0,
    whiteSpace: 'nowrap' as const,
    fontFamily: F.display,
    fontWeight: 600,
    fontSize: 76,
    lineHeight: 1,
    letterSpacing: '-0.03em',
    color: col,
  }
  return (
    <div style={{ position: 'relative', height: 84, width: 420 }}>
      <style>{DOT_CSS}</style>
      <div className="dg-out" style={{ ...base, animationDelay: `${DELAY}s` }}>
        41 из 58
      </div>
      <div className="dg-in" style={{ ...base, animationDelay: `${DELAY}s` }}>
        36 из 57
      </div>
    </div>
  )
}

export function DotLegend({ dark = false }: { dark?: boolean }) {
  const text = dark ? C.onDarkMute : C.mute
  const item = (swatch: ReactNode, label: string) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      {swatch}
      <span style={{ fontFamily: F.display, fontSize: T.label, color: text }}>{label}</span>
    </div>
  )
  const dot = (fill: string, extra?: CSSProperties) => (
    <span style={{ width: 22, height: 22, borderRadius: 11, background: fill, flex: 'none', ...extra }} />
  )
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {item(dot(dark ? C.malachiteSoft : C.malachite), 'получено и подтверждено')}
      {item(
        dot(`repeating-linear-gradient(45deg, ${C.ochre} 0 4px, ${dark ? C.graphite : C.chalk} 4px 7px)`, {
          border: `2px solid ${C.ochre}`,
        }),
        'по рентгену не доказано',
      )}
      {item(dot('transparent', { border: `2px dashed ${text}` }), 'убрано: было в обучающих данных')}
      {item(dot(dark ? '#2D4651' : C.chalk3), 'не получилось')}
    </div>
  )
}
