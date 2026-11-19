import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { StageMark } from '../components/StageMark'
import { formatPresentationDate, listPresentations } from '../data/presentations'
import { getTheme } from '../lib/themes'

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
              HTML-презентации под вузовскую аудиторию: полноэкран, 16:9, без PowerPoint.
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
              {presentations.map((item, i) => (
                <li key={item.slug} className="border-b border-hairline">
                  <Link
                    to={`/p/${item.slug}?s=1`}
                    className="group grid grid-cols-[3rem_minmax(0,1fr)_auto] items-baseline gap-x-4 py-5 transition-colors hover:bg-ink-raised/60 sm:grid-cols-[4rem_minmax(0,1fr)_10rem] sm:gap-x-6"
                  >
                    <span className="font-mono text-sm text-accent tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-lg font-medium text-paper transition-colors group-hover:text-accent sm:text-xl">
                        {item.title}
                      </span>
                      {item.theme ? (
                        <span className="mt-1 block text-sm text-muted">
                          {getTheme(item.theme).label}
                        </span>
                      ) : null}
                    </span>
                    <time
                      dateTime={item.date}
                      className="font-mono text-xs text-muted sm:text-right sm:text-sm"
                    >
                      {formatPresentationDate(item.date)}
                    </time>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}
