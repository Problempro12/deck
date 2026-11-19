import type { ReactNode } from 'react'
import { getTheme, type DeckThemeId } from '../lib/themes'

export function SlideShell({
  theme = 'dark-academic',
  eyebrow,
  title,
  children,
  wide = true,
}: {
  theme?: DeckThemeId
  eyebrow?: string
  title: string
  children?: ReactNode
  /** Use full slide width for dense content */
  wide?: boolean
}) {
  const t = getTheme(theme)

  return (
    <div className={`flex h-full flex-col gap-8 px-10 py-8 sm:px-14 sm:py-10 ${t.shell}`}>
      <div className="shrink-0">
        {eyebrow ? (
          <p className={`mb-3 font-mono text-sm sm:text-base ${t.eyebrow}`}>{eyebrow}</p>
        ) : null}
        <h1
          className={`font-display leading-[1.08] font-medium tracking-tight ${
            wide ? 'max-w-none' : 'max-w-4xl'
          } text-5xl sm:text-6xl ${t.title}`}
        >
          {title}
        </h1>
      </div>
      {children ? (
        <div
          className={`min-h-0 flex-1 overflow-hidden leading-snug ${
            wide ? 'max-w-none' : 'max-w-4xl'
          } text-2xl sm:text-3xl ${t.body}`}
        >
          {children}
        </div>
      ) : null}
    </div>
  )
}
