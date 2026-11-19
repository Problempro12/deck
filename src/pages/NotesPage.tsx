import { useCallback, useEffect, useMemo } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { getDeck } from '../decks/registry'
import { clampSlideIndex, parseSlideParam, toSlideParam } from '../lib/slideIndex'
import { deckHasNotes } from '../types'
import { NotFoundPage } from './NotFoundPage'

export function NotesPage() {
  const { slug = '' } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const deck = getDeck(slug)

  const notedSlides = useMemo(
    () => (deck?.slides ?? []).filter((slide) => Boolean(slide.notes?.trim())),
    [deck],
  )

  const total = notedSlides.length

  const index = useMemo(() => {
    return parseSlideParam(searchParams.get('s'), total)
  }, [searchParams, total])

  const safeIndex = clampSlideIndex(index, total)
  const current = notedSlides[safeIndex]

  const go = useCallback(
    (next: number) => {
      const params = new URLSearchParams(searchParams)
      params.set('s', toSlideParam(clampSlideIndex(next, total)))
      setSearchParams(params, { replace: true })
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [searchParams, setSearchParams, total],
  )

  useEffect(() => {
    if (!deck || total === 0) return
    if (!searchParams.get('s')) {
      const params = new URLSearchParams(searchParams)
      params.set('s', '1')
      setSearchParams(params, { replace: true })
    }
  }, [deck, searchParams, setSearchParams, total])

  useEffect(() => {
    if (!deck) return
    document.title = `Доклад: ${deck.title} — Deck`
  }, [deck])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' || event.key === ' ') {
        event.preventDefault()
        go(safeIndex + 1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        go(safeIndex - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, safeIndex])

  if (!deck || !deckHasNotes(deck) || total === 0) {
    return <NotFoundPage />
  }

  const originalIndex = deck.slides.findIndex((slide) => slide.id === current?.id)

  return (
    <main className="min-h-dvh bg-ink text-paper">
      <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-4 pb-[calc(7rem+env(safe-area-inset-bottom))] pt-4 sm:px-6">
        <header className="mb-6 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-xs text-accent">Доклад · телефон</p>
            <h1 className="font-display mt-1 truncate text-xl font-medium tracking-tight">
              {deck.title}
            </h1>
          </div>
          <Link
            to={`/p/${deck.slug}?s=${originalIndex >= 0 ? originalIndex + 1 : 1}`}
            className="shrink-0 rounded-md border border-hairline bg-ink-card px-2.5 py-1.5 font-mono text-xs text-paper-dim"
          >
            Слайды
          </Link>
        </header>

        <div className="mb-4 flex items-center justify-between gap-3 border-b border-hairline pb-3">
          <p className="font-mono text-sm text-accent tabular-nums">
            {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </p>
          <p className="truncate text-sm text-muted">
            слайд презентации {originalIndex >= 0 ? originalIndex + 1 : '—'}
          </p>
        </div>

        <p className="font-display text-3xl leading-tight font-medium tracking-tight sm:text-4xl">
          {current?.noteTitle ?? current?.id}
        </p>

        <div className="mt-6 space-y-5 text-lg leading-relaxed whitespace-pre-wrap text-paper-dim sm:text-xl">
          {current?.notes}
        </div>

        {safeIndex < total - 1 ? (
          <p className="mt-10 border-t border-hairline pt-4 text-sm text-muted">
            Дальше:{' '}
            <span className="text-paper">
              {notedSlides[safeIndex + 1]?.noteTitle ?? notedSlides[safeIndex + 1]?.id}
            </span>
          </p>
        ) : (
          <p className="mt-10 border-t border-hairline pt-4 text-sm text-muted">Конец доклада</p>
        )}
      </div>

      <div className="fixed inset-x-0 bottom-0 border-t border-hairline bg-ink/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-xl gap-3 px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:px-6">
          <button
            type="button"
            disabled={safeIndex === 0}
            onClick={() => go(safeIndex - 1)}
            className="min-h-14 flex-1 rounded-xl border border-hairline bg-ink-raised text-lg font-medium transition-colors disabled:opacity-35"
          >
            Назад
          </button>
          <button
            type="button"
            disabled={safeIndex >= total - 1}
            onClick={() => go(safeIndex + 1)}
            className="min-h-14 flex-[1.4] rounded-xl bg-accent text-lg font-medium text-accent-ink transition-colors disabled:opacity-35"
          >
            Далее
          </button>
        </div>
      </div>
    </main>
  )
}
