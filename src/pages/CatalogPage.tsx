import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { StageMark } from '../components/StageMark'
import { formatPresentationDate, listPresentations } from '../data/presentations'
import { getDeck } from '../decks/registry'
import { getTheme } from '../lib/themes'
import { deckHasNotes } from '../types'

export function CatalogPage() {
  const presentations = listPresentations()

  useEffect(() => {
    document.title = 'Deck — колоды для проектора'
  }, [])

  return (
    <main className="min-h-screen bg-ink text-paper">
      <div className="mx-auto w-full max-w-6xl px-6 py-8 sm:px-8 sm:py-10">
        <nav className="mb-16 flex items-baseline justify-between gap-4">
          <span className="font-display text-lg font-medium tracking-tight">Deck</span>
          <span className="font-mono text-xs text-muted">deck.kpit.pw</span>
        </nav>

        <section className="rise-in grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-end lg:gap-16">
          <div>
            <h1 className="font-display text-5xl leading-[1.05] font-medium tracking-tight sm:text-6xl lg:text-7xl">
              Колоды
              <span className="block text-paper-dim">для проектора</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-paper-dim sm:text-lg">
              На компьютере — слайды в полный экран. На телефоне — доклад к колоде, параллельно.
            </p>
          </div>

          <div className="rise-in-delay">
            <StageMark />
          </div>
        </section>

        <section className="mt-20 sm:mt-24">
          <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-hairline pb-3">
            <h2 className="text-sm font-medium text-paper">Очередь</h2>
            <p className="font-mono text-xs text-muted">
              {String(presentations.length).padStart(2, '0')}{' '}
              {presentations.length === 1 ? 'колода' : 'колод'}
            </p>
          </div>

          {presentations.length === 0 ? (
            <p className="rounded-lg border border-hairline bg-ink-card px-5 py-8 text-paper-dim">
              Пока пусто — новые колоды появятся здесь
            </p>
          ) : (
            <ul>
              {presentations.map((item, i) => {
                const deck = getDeck(item.slug)
                const hasNotes = deck ? deckHasNotes(deck) : false

                return (
                  <li key={item.slug} className="border-b border-hairline">
                    <div className="grid grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-x-4 py-5 sm:grid-cols-[4rem_minmax(0,1fr)_auto] sm:gap-x-6">
                      <span className="font-mono text-sm text-accent tabular-nums">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <Link
                          to={`/p/${item.slug}?s=1`}
                          className="block truncate text-lg font-medium text-paper transition-colors hover:text-accent sm:text-xl"
                        >
                          {item.title}
                        </Link>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                          {item.theme ? <span>{getTheme(item.theme).label}</span> : null}
                          <time dateTime={item.date}>{formatPresentationDate(item.date)}</time>
                        </div>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-2 sm:flex-row sm:items-center">
                        <Link
                          to={`/p/${item.slug}?s=1`}
                          className="rounded-md border border-hairline px-3 py-2 text-sm transition-colors hover:bg-ink-raised"
                        >
                          Слайды
                        </Link>
                        {hasNotes ? (
                          <Link
                            to={`/p/${item.slug}/notes?s=1`}
                            className="rounded-md bg-accent px-3 py-2 text-sm font-medium text-accent-ink transition-colors hover:bg-accent/90"
                          >
                            Доклад
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}
