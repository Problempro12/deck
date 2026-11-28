import { useCallback, useEffect, useMemo } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { getDeck } from '../decks/registry'
import { useLinkLamp } from '../hooks/useLinkLamp'
import { useSlideSync } from '../hooks/useSlideSync'
import type { LinkLamp } from '../lib/slideSync'
import { clampSlideIndex, parseSlideParam, toSlideParam } from '../lib/slideIndex'
import { deckHasNotes } from '../types'
import { NotFoundPage } from './NotFoundPage'

export function NotesPage() {
  const { slug = '' } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const deck = getDeck(slug)

  const total = deck?.slides.length ?? 0

  const index = useMemo(() => parseSlideParam(searchParams.get('s'), total), [searchParams, total])
  const safeIndex = clampSlideIndex(index, total)
  const current = deck?.slides[safeIndex]

  const go = useCallback(
    (next: number) => {
      const params = new URLSearchParams(searchParams)
      params.set('s', toSlideParam(clampSlideIndex(next, total)))
      setSearchParams(params, { replace: true })
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [searchParams, setSearchParams, total],
  )

  useSlideSync({
    roomId: slug,
    slug,
    index: safeIndex,
    enabled: Boolean(deck),
    onRemoteIndex: go,
  })

  const lamp = useLinkLamp(slug, 'phone', Boolean(deck))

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

  const hasNotes = Boolean(current?.notes?.trim())
  const next = deck.slides[safeIndex + 1]
  const progress = total > 1 ? (safeIndex / (total - 1)) * 100 : 100

  return (
    <main className="catalog-ambient min-h-dvh text-[#f5f5f7] selection:bg-white/20">
      <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-4 pt-4 pb-[calc(8rem+env(safe-area-inset-bottom))] sm:px-6">
        {/* Floating glass header */}
        <header className="liquid-pill sticky top-3 z-20 flex items-center justify-between gap-3 rounded-full py-2 pr-2 pl-4">
          <div className="min-w-0">
            <p className="text-[10px] font-medium tracking-[0.14em] text-white/45 uppercase">
              Доклад
            </p>
            <h1 className="truncate text-sm font-semibold tracking-[-0.01em] text-white">
              {deck.title}
            </h1>
          </div>
          <Link
            to={`/p/${deck.slug}?s=${toSlideParam(safeIndex)}`}
            className="liquid-btn shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium"
          >
            Слайды
          </Link>
        </header>

        {/* Remote control notice */}
        <div className="liquid-panel mt-4 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-white/70">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/70" aria-hidden="true" />
          <span>Кнопки ниже листают и доклад, и слайды на проекторе</span>
        </div>

        {/* Counter + link status */}
        <div className="mt-6 flex items-center justify-between gap-3">
          <p className="font-mono text-sm text-white/60 tabular-nums">
            <span className="text-white">{String(safeIndex + 1).padStart(2, '0')}</span>
            <span className="text-white/35"> / {String(total).padStart(2, '0')}</span>
          </p>
          <LinkLampView state={lamp} />
        </div>

        {/* Progress hairline */}
        <div className="mt-3 h-px w-full overflow-hidden rounded-full bg-white/[0.08]">
          <div
            className="h-full rounded-full bg-white/70 transition-[width] duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Slide title and talk text */}
        <h2 className="apple-headline mt-8 text-4xl leading-[1.05] font-semibold tracking-[-0.035em] sm:text-5xl">
          {current?.noteTitle ?? `Слайд ${safeIndex + 1}`}
        </h2>

        <div className="mt-6 space-y-5 text-lg leading-relaxed whitespace-pre-wrap text-white/70 sm:text-xl">
          {hasNotes
            ? current?.notes
            : 'Для этого слайда текста доклада пока нет — но пульт всё равно переключает презентацию.'}
        </div>

        {next ? (
          <div className="liquid-panel mt-10 rounded-2xl px-4 py-3 text-sm text-white/55">
            Дальше: <span className="text-white">{next.noteTitle ?? `Слайд ${safeIndex + 2}`}</span>
          </div>
        ) : (
          <div className="liquid-panel mt-10 rounded-2xl px-4 py-3 text-sm text-white/55">
            Конец доклада
          </div>
        )}
      </div>

      {/* Floating glass dock with prev / next */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        <div className="liquid-pill flex w-full max-w-xl gap-2.5 rounded-full p-2">
          <button
            type="button"
            disabled={safeIndex === 0}
            onClick={() => go(safeIndex - 1)}
            className="liquid-btn min-h-12 flex-1 rounded-full text-base font-medium disabled:opacity-35"
          >
            Назад
          </button>
          <button
            type="button"
            disabled={safeIndex >= total - 1}
            onClick={() => go(safeIndex + 1)}
            className="apple-btn-primary min-h-12 flex-[1.4] rounded-full text-base font-medium disabled:opacity-35"
          >
            Далее · слайд
          </button>
        </div>
      </div>
    </main>
  )
}

function LinkLampView({ state }: { state: LinkLamp }) {
  const label =
    state === 'live'
      ? 'Компьютер на связи'
      : state === 'down'
        ? 'Не удалось подключиться'
        : 'Подключение…'

  return (
    <p className="liquid-pill flex items-center gap-2 rounded-full px-3 py-1 text-xs text-white/65" role="status">
      <span className={`link-lamp link-lamp-${state}`} aria-hidden />
      <span className="truncate">{label}</span>
    </p>
  )
}
