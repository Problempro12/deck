import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { StageMark } from '../components/StageMark'
import { formatPresentationDate, listPresentations } from '../data/presentations'
import { getDeck } from '../decks/registry'
import { readLastVisit } from '../lib/lastVisit'
import { getTheme, getThemeAccent } from '../lib/themes'
import { deckHasNotes } from '../types'

function slideWord(n: number): string {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return 'слайд'
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'слайда'
  return 'слайдов'
}

export function CatalogPage() {
  const presentations = listPresentations()
  const [query, setQuery] = useState('')
  const [lastVisit, setLastVisit] = useState(() => readLastVisit())
  const filterRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    document.title = 'Deck — колоды для проектора'
    setLastVisit(readLastVisit())
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return
      }
      event.preventDefault()
      filterRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const continueItem = useMemo(() => {
    if (!lastVisit) return null
    const meta = presentations.find((item) => item.slug === lastVisit.slug)
    if (!meta) return null
    return { meta, slide: lastVisit.slide }
  }, [lastVisit, presentations])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return presentations
    return presentations.filter((item) => {
      const hay = `${item.title} ${item.description ?? ''}`.toLowerCase()
      return hay.includes(q)
    })
  }, [presentations, query])

  return (
    <main className="catalog-ambient min-h-screen text-paper">
      <div className="mx-auto w-full max-w-6xl px-6 py-8 sm:px-8 sm:py-10">
        <nav className="mb-14 flex items-baseline justify-between gap-4">
          <span className="font-display text-lg font-medium tracking-tight">Deck</span>
          <span className="font-mono text-xs text-muted">deck.kpit.pw</span>
        </nav>

        <section className="rise-in grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.2fr)] lg:items-end lg:gap-14">
          <div>
            <p className="font-mono text-xs tracking-wide text-accent">сцена · проектор · телефон</p>
            <h1 className="font-display mt-3 text-5xl leading-[1.02] font-medium tracking-tight sm:text-6xl lg:text-7xl">
              Deck
            </h1>
            <p className="mt-2 font-display text-3xl leading-tight text-paper-dim sm:text-4xl">
              Колоды для проектора
            </p>
            <p className="mt-5 max-w-md text-base leading-relaxed text-paper-dim sm:text-lg">
              Сцены для докладов. На компьютере — полноэкран, на телефоне — текст рядом.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#queue"
                className="rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-accent-ink transition-colors hover:bg-accent/90"
              >
                К очереди
              </a>
              <p className="font-mono text-xs text-muted">
                <kbd className="rounded border border-hairline px-1.5 py-0.5 text-paper-dim">/</kbd> поиск
              </p>
            </div>
          </div>

          <div className="rise-in-delay">
            <StageMark subtitle="сцена готова" />
          </div>
        </section>

        {continueItem ? (
          <section className="rise-in-delay mt-10">
            <Link
              to={`/p/${continueItem.meta.slug}?s=${continueItem.slide}`}
              className="group flex flex-wrap items-center justify-between gap-3 rounded-xl border border-hairline bg-ink-card/70 px-5 py-4 transition-colors hover:border-accent/40 hover:bg-ink-raised/80"
            >
              <div className="min-w-0">
                <p className="font-mono text-xs tracking-wide text-accent">Продолжить</p>
                <p className="mt-1 truncate text-lg font-medium text-paper group-hover:text-accent">
                  {continueItem.meta.title}
                </p>
              </div>
              <p className="shrink-0 font-mono text-sm text-muted">
                слайд {String(continueItem.slide).padStart(2, '0')}
              </p>
            </Link>
          </section>
        ) : null}

        <section id="queue" className="mt-16 scroll-mt-8 sm:mt-20">
          <div className="mb-5 flex flex-col gap-4 border-b border-hairline pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-sm font-medium text-paper">Очередь</h2>
              <p className="mt-1 font-mono text-xs text-muted">
                {String(filtered.length).padStart(2, '0')} из {String(presentations.length).padStart(2, '0')}
              </p>
            </div>
            <label className="relative block w-full sm:max-w-xs">
              <span className="sr-only">Фильтр колод</span>
              <input
                ref={filterRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Название или автор…"
                className="w-full rounded-md border border-hairline bg-ink-card/80 px-3 py-2 text-sm text-paper outline-none placeholder:text-muted focus:border-accent/50"
              />
            </label>
          </div>

          {filtered.length === 0 ? (
            <p className="rounded-lg border border-hairline bg-ink-card/60 px-5 py-8 text-paper-dim">Ничего</p>
          ) : (
            <ul>
              {filtered.map((item, i) => {
                const deck = getDeck(item.slug)
                const hasNotes = deck ? deckHasNotes(deck) : false
                const slideCount = deck?.slides.length ?? 0
                const accent = getThemeAccent(item.theme)
                const themeLabel = item.theme ? getTheme(item.theme).label : null

                return (
                  <li
                    key={item.slug}
                    className="queue-rise border-b border-hairline"
                    style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
                  >
                    <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 py-5 sm:gap-x-6">
                      <div className="flex items-center gap-3">
                        <span
                          className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: accent }}
                          aria-hidden="true"
                        />
                        <span className="font-mono text-sm text-accent tabular-nums">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <Link
                          to={`/p/${item.slug}?s=1`}
                          className="block truncate text-lg font-medium text-paper transition-colors hover:text-accent sm:text-xl"
                        >
                          {item.title}
                        </Link>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                          {themeLabel ? <span>{themeLabel}</span> : null}
                          <time dateTime={item.date}>{formatPresentationDate(item.date)}</time>
                          {slideCount > 0 ? (
                            <span>
                              {slideCount} {slideWord(slideCount)}
                            </span>
                          ) : null}
                        </div>
                        {item.description ? (
                          <p className="mt-1 truncate text-sm text-paper-dim">{item.description}</p>
                        ) : null}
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
