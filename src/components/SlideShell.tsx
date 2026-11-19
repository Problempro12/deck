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
    <div className={`flex h-full flex-col justify-between px-12 py-10 sm:px-16 sm:py-12 ${t.shell}`}>
      <div>
        {eyebrow ? (
          <p className={`mb-4 font-mono text-xs ${t.eyebrow}`}>{eyebrow}</p>
        ) : null}
        <h1
          className={`font-display max-w-4xl text-4xl leading-[1.1] font-medium tracking-tight sm:text-5xl lg:text-6xl ${t.title}`}
        >
          {title}
        </h1>
      </div>
      {children ? (
        <div className={`max-w-3xl text-lg leading-relaxed sm:text-xl ${t.body}`}>{children}</div>
      ) : null}
    </div>
  )
}
