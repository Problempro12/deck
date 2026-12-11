import type { CSSProperties, ReactNode } from 'react'
import { Contours } from './Contours'
import { CoreStrip } from './CoreStrip'
import { C, F, T } from './tokens'

type FrameProps = {
  tone?: 'light' | 'dark'
  contour?: 'a' | 'b' | 'c'
  /** Источник внизу слева: где взяты цифры и рисунки */
  source?: string
  crest?: boolean
  children: ReactNode
}

/** Холст слайда 1280×720: фон, «керн» слева, область контента, строка источника. */
export function Frame({ tone = 'light', contour, source, crest, children }: FrameProps) {
  const dark = tone === 'dark'
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: dark ? C.graphite : C.chalk,
        color: dark ? C.onDark : C.ink,
        fontFamily: F.display,
      }}
    >
      {contour ? <Contours variant={contour} tone={tone} /> : null}
      <CoreStrip tone={tone} />
      <div
        style={{
          position: 'absolute',
          left: 120,
          right: 72,
          top: 56,
          bottom: source ? 80 : 52,
        }}
      >
        {children}
      </div>
      {source ? (
        <p
          style={{
            position: 'absolute',
            left: 120,
            right: 72,
            bottom: 28,
            margin: 0,
            fontFamily: F.mono,
            fontSize: T.micro,
            lineHeight: 1.3,
            color: dark ? C.onDarkMute : C.mute,
          }}
        >
          {source}
        </p>
      ) : null}
      {crest ? (
        <img
          src="/gorny/logo.png"
          alt=""
          style={{
            position: 'absolute',
            right: 56,
            top: 40,
            height: 64,
            width: 'auto',
            opacity: dark ? 0.9 : 1,
            filter: dark ? 'brightness(0) invert(1)' : undefined,
          }}
        />
      ) : null}
    </div>
  )
}

export function H1({
  children,
  dark,
  size = T.h1,
  width = 1020,
  style,
}: {
  children: ReactNode
  dark?: boolean
  size?: number
  width?: number
  style?: CSSProperties
}) {
  return (
    <h1
      style={{
        margin: 0,
        maxWidth: width,
        fontFamily: F.display,
        fontWeight: 600,
        fontSize: size,
        lineHeight: 1.1,
        letterSpacing: '-0.018em',
        color: dark ? C.onDark : C.ink,
        textWrap: 'balance',
        ...style,
      }}
    >
      {children}
    </h1>
  )
}

export function P({
  children,
  dark,
  size = T.body,
  width = 760,
  style,
}: {
  children: ReactNode
  dark?: boolean
  size?: number
  width?: number
  style?: CSSProperties
}) {
  return (
    <p
      style={{
        margin: 0,
        maxWidth: width,
        fontFamily: F.display,
        fontWeight: 400,
        fontSize: size,
        lineHeight: 1.32,
        color: dark ? C.onDarkMute : C.mute,
        textWrap: 'pretty',
        ...style,
      }}
    >
      {children}
    </p>
  )
}

/** Карточка-образец: новое понятие, определение шрифтом с засечками. Появляется один раз. */
export function Term({
  word,
  children,
  dark,
  width = 400,
  style,
}: {
  word: string
  children: ReactNode
  dark?: boolean
  width?: number
  style?: CSSProperties
}) {
  return (
    <aside
      style={{
        width,
        padding: '14px 18px 16px 20px',
        borderLeft: `4px solid ${dark ? C.azuriteSoft : C.azurite}`,
        background: dark ? 'rgb(255 255 255 / 0.05)' : 'rgb(16 72 98 / 0.06)',
        fontFamily: F.serif,
        fontSize: T.label,
        lineHeight: 1.38,
        color: dark ? C.onDark : C.ink,
        ...style,
      }}
    >
      <b style={{ fontFamily: F.mono, fontWeight: 500, fontSize: T.micro, letterSpacing: '0.04em' }}>
        {word}
      </b>
      <div style={{ marginTop: 4, fontStyle: 'italic' }}>{children}</div>
    </aside>
  )
}

export function Mono({
  children,
  dark,
  size = T.label,
  color,
  style,
}: {
  children: ReactNode
  dark?: boolean
  size?: number
  color?: string
  style?: CSSProperties
}) {
  return (
    <span
      style={{
        fontFamily: F.mono,
        fontSize: size,
        color: color ?? (dark ? C.onDarkMute : C.mute),
        ...style,
      }}
    >
      {children}
    </span>
  )
}
