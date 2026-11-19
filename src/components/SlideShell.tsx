import type { ReactNode } from 'react'
import { getTheme, type DeckThemeId } from '../lib/themes'

export function SlideShell({
  theme = 'dark-academic',
  eyebrow,
  title,
  children,
}: {
  theme?: DeckThemeId
  eyebrow?: string
  title: string
  children?: ReactNode
}) {
  const t = getTheme(theme)

  return (
    <div className={`flex h-full flex-col justify-between px-14 py-12 ${t.shell}`}>
      <div>
        {eyebrow ? (
          <p className={`mb-4 text-sm font-medium tracking-[0.18em] uppercase ${t.eyebrow}`}>
            {eyebrow}
          </p>
        ) : null}
        <h1
          className={`font-display max-w-4xl text-5xl leading-tight font-medium tracking-tight sm:text-6xl ${t.title}`}
        >
          {title}
        </h1>
      </div>
      {children ? (
        <div className={`max-w-3xl text-xl leading-relaxed ${t.body}`}>{children}</div>
      ) : null}
    </div>
  )
}
