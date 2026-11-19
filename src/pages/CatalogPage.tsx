import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { formatPresentationDate, listPresentations } from '../data/presentations'
import { getTheme } from '../lib/themes'

export function CatalogPage() {
  const presentations = listPresentations()

  useEffect(() => {
    document.title = 'Deck — презентации'
  }, [])

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-6 py-14 sm:px-8">
      <header className="mb-12">
        <p className="mb-3 text-sm font-medium tracking-[0.2em] text-accent uppercase">deck.kpit.pw</p>
        <h1 className="font-display text-5xl font-medium tracking-tight text-ink sm:text-6xl">
          Презентации
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Выбери колоду и открой в полноэкранном режиме на проекторе.
        </p>
      </header>

      {presentations.length === 0 ? (
        <p className="rounded-lg border border-ink/10 bg-paper-deep/60 px-5 py-8 text-muted">
          Пока нет презентаций. Скоро появятся здесь.
        </p>
      ) : (
        <ul className="divide-y divide-ink/10 border-y border-ink/10">
          {presentations.map((item) => (
            <li key={item.slug}>
              <Link
                to={`/p/${item.slug}?s=1`}
                className="group flex flex-col gap-1 py-5 transition sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span>
                  <span className="block text-xl font-medium text-ink group-hover:text-accent">
                    {item.title}
                  </span>
                  {item.theme ? (
                    <span className="mt-1 block text-xs tracking-wide text-muted uppercase">
                      {getTheme(item.theme).label}
                    </span>
                  ) : null}
                </span>
                <time dateTime={item.date} className="shrink-0 text-sm text-muted">
                  {formatPresentationDate(item.date)}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
