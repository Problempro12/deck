import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CatalogFooter } from '../components/CatalogFooter'
import { StageMark } from '../components/StageMark'
import {
  formatPresentationDate,
  getSubject,
  listPresentations,
  SUBJECTS,
} from '../data/presentations'
import { getDeck } from '../decks/registry'
import { useSyncHealth, type SyncHealth } from '../hooks/useSyncHealth'
import { readLastVisit } from '../lib/lastVisit'
import { readPinnedDecks, togglePinnedDeck, writePinnedDecks } from '../lib/pinnedDecks'
import { getTheme, getThemeAccent } from '../lib/themes'
import { deckHasNotes, type PresentationMeta, type SubjectId } from '../types'

type ViewMode = 'list' | 'grid'
type SubjectFilter = 'all' | SubjectId

type QueueSection = {
  id: string
  title: string
  items: PresentationMeta[]
}

function slideWord(n: number): string {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return 'слайд'
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'слайда'
  return 'слайдов'
}

function PinIcon({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="14"
      height="14"
      fill={active ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5.5 2.5h5l-.8 4.2 1.8 1.8v1H8.7v3.5L8 14l-.7-1V9.5H4.5v-1l1.8-1.8-.8-4.2Z" />
    </svg>
  )
}

function syncMeta(status: SyncHealth): { dotClass: string; title: string; label: string } {
  if (status === 'online') {
    return {
      dotClass: 'bg-[#30d158] shadow-[0_0_8px_rgb(48_209_88/0.75)]',
      title: 'Сервер синхронизации онлайн',
      label: 'Sync',
    }
  }
  if (status === 'offline') {
    return {
      dotClass: 'bg-[#ff453a]/80',
      title: 'Синхронизация недоступна — работает офлайн-режим',
      label: 'Офлайн',
    }
  }
  return {
    dotClass: 'bg-white/40 animate-pulse',
    title: 'Проверка сервера синхронизации…',
    label: 'Sync',
  }
}

function sortPinnedFirst(items: PresentationMeta[], pinned: string[]): PresentationMeta[] {
  if (pinned.length === 0) return items
  const pinSet = new Set(pinned)
  return [...items.filter((item) => pinSet.has(item.slug)), ...items.filter((item) => !pinSet.has(item.slug))]
}

function ListRow({
  item,
  index,
  pinned,
  onTogglePin,
}: {
  item: PresentationMeta
  index: number
  pinned: string[]
  onTogglePin: (slug: string) => void
}) {
  const deck = getDeck(item.slug)
  const hasNotes = deck ? deckHasNotes(deck) : false
  const slideCount = deck?.slides.length ?? 0
  const accent = getThemeAccent(item.theme)
  const themeLabel = item.theme ? getTheme(item.theme).label : null
  const isPinned = pinned.includes(item.slug)

  return (
    <li
      className="queue-rise group relative transition-colors hover:bg-white/[0.035]"
      style={{ animationDelay: `${Math.min(index, 8) * 35}ms` }}
    >
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 px-5 py-5 sm:gap-x-5 sm:px-6">
        <div className="flex items-center gap-3">
          <span
            className="inline-block h-2.5 w-2.5 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-125"
            style={{
              backgroundColor: accent,
              boxShadow: `0 0 10px ${accent}66`,
            }}
            aria-hidden="true"
          />
          <span className="font-mono text-xs text-white/40 tabular-nums">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Link
              to={`/p/${item.slug}?s=1`}
              className="block truncate text-base font-medium tracking-[-0.015em] text-white/95 transition-colors group-hover:text-white sm:text-lg"
            >
              {item.title}
            </Link>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-white/45 sm:text-sm">
            {themeLabel ? <span>{themeLabel}</span> : null}
            <span aria-hidden="true">·</span>
            <time dateTime={item.date}>{formatPresentationDate(item.date)}</time>
            {slideCount > 0 ? (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  {slideCount} {slideWord(slideCount)}
                </span>
              </>
            ) : null}
          </div>
          {item.description ? (
            <p className="mt-1 truncate text-xs text-white/55 sm:text-sm">{item.description}</p>
          ) : null}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => onTogglePin(item.slug)}
            aria-pressed={isPinned}
            aria-label={isPinned ? `Открепить ${item.title}` : `Закрепить ${item.title}`}
            title={isPinned ? 'Открепить' : 'Закрепить сверху'}
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all ${
              isPinned
                ? 'border-white/25 bg-white/15 text-white'
                : 'border-transparent text-white/30 opacity-70 hover:border-white/15 hover:bg-white/[0.08] hover:text-white group-hover:opacity-100'
            }`}
          >
            <PinIcon active={isPinned} />
          </button>
          <div className="flex flex-col items-end gap-2 sm:flex-row sm:items-center">
            <Link
              to={`/p/${item.slug}?s=1`}
              className="liquid-btn rounded-full px-3.5 py-1.5 text-xs font-medium sm:text-sm"
            >
              Слайды
            </Link>
            {hasNotes ? (
              <Link
                to={`/p/${item.slug}/notes?s=1`}
                className="apple-btn-primary rounded-full px-3.5 py-1.5 text-xs font-medium sm:text-sm"
              >
                Доклад
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </li>
  )
}

function GridCard({
  item,
  index,
  pinned,
  onTogglePin,
}: {
  item: PresentationMeta
  index: number
  pinned: string[]
  onTogglePin: (slug: string) => void
}) {
  const deck = getDeck(item.slug)
  const hasNotes = deck ? deckHasNotes(deck) : false
  const slideCount = deck?.slides.length ?? 0
  const accent = getThemeAccent(item.theme)
  const themeLabel = item.theme ? getTheme(item.theme).label : null
  const isPinned = pinned.includes(item.slug)

  return (
    <li
      className="queue-rise liquid-panel group relative flex flex-col justify-between overflow-hidden rounded-[22px] p-5 transition-all hover:border-white/22 hover:bg-white/[0.06]"
      style={{ animationDelay: `${Math.min(index, 8) * 35}ms` }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-0.5 opacity-80"
        style={{
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
        }}
      />

      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} aria-hidden="true" />
            <span className="font-mono text-xs text-white/45">{String(index + 1).padStart(2, '0')}</span>
          </div>
          <div className="flex items-center gap-1.5">
            {slideCount > 0 ? (
              <span className="font-mono text-[11px] text-white/40">
                {slideCount} {slideWord(slideCount)}
              </span>
            ) : null}
            <button
              type="button"
              onClick={() => onTogglePin(item.slug)}
              aria-pressed={isPinned}
              aria-label={isPinned ? `Открепить ${item.title}` : `Закрепить ${item.title}`}
              title={isPinned ? 'Открепить' : 'Закрепить сверху'}
              className={`flex h-7 w-7 items-center justify-center rounded-full border transition-all ${
                isPinned
                  ? 'border-white/25 bg-white/15 text-white'
                  : 'border-transparent text-white/35 hover:border-white/15 hover:bg-white/[0.08] hover:text-white'
              }`}
            >
              <PinIcon active={isPinned} />
            </button>
          </div>
        </div>

        <Link
          to={`/p/${item.slug}?s=1`}
          className="mt-3 block text-base leading-snug font-medium tracking-[-0.015em] text-white/95 group-hover:text-white"
        >
          {item.title}
        </Link>

        <div className="mt-2 flex flex-wrap items-center gap-x-2 text-xs text-white/45">
          {themeLabel ? <span>{themeLabel}</span> : null}
          <span aria-hidden="true">·</span>
          <time dateTime={item.date}>{formatPresentationDate(item.date)}</time>
        </div>

        {item.description ? (
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/55">{item.description}</p>
        ) : null}
      </div>

      <div className="mt-5 flex items-center gap-2 border-t border-white/[0.07] pt-3">
        <Link
          to={`/p/${item.slug}?s=1`}
          className="liquid-btn flex-1 rounded-full py-1.5 text-center text-xs font-medium"
        >
          Слайды
        </Link>
        {hasNotes ? (
          <Link
            to={`/p/${item.slug}/notes?s=1`}
            className="apple-btn-primary flex-1 rounded-full py-1.5 text-center text-xs font-medium"
          >
            Доклад
          </Link>
        ) : null}
      </div>
    </li>
  )
}

export function CatalogPage() {
  const presentations = listPresentations()
  const [query, setQuery] = useState('')
  const [view, setView] = useState<ViewMode>('list')
  const [subjectFilter, setSubjectFilter] = useState<SubjectFilter>('all')
  const [lastVisit, setLastVisit] = useState(() => readLastVisit())
  const [pinned, setPinned] = useState<string[]>(() => readPinnedDecks())
  const filterRef = useRef<HTMLInputElement>(null)
  const syncHealth = useSyncHealth()

  useEffect(() => {
    document.title = 'Deck — презентации для проектора'
    setLastVisit(readLastVisit())
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const inInput =
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        filterRef.current?.focus()
        return
      }

      if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey && !inInput) {
        event.preventDefault()
        filterRef.current?.focus()
        return
      }

      if (event.key === 'Escape' && document.activeElement === filterRef.current) {
        setQuery('')
        filterRef.current?.blur()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const focusSearch = () => {
    filterRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    filterRef.current?.focus()
  }

  const handleTogglePin = (slug: string) => {
    setPinned((current) => {
      const next = togglePinnedDeck(current, slug)
      writePinnedDecks(next)
      return next
    })
  }

  const continueItem = useMemo(() => {
    if (!lastVisit) return null
    const meta = presentations.find((item) => item.slug === lastVisit.slug)
    if (!meta) return null
    return { meta, slide: lastVisit.slide }
  }, [lastVisit, presentations])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return presentations.filter((item) => {
      if (subjectFilter !== 'all' && item.subjectId !== subjectFilter) return false
      if (!q) return true
      const subjectLabel = getSubject(item.subjectId).label.toLowerCase()
      const hay = `${item.title} ${item.description ?? ''} ${subjectLabel}`.toLowerCase()
      return hay.includes(q)
    })
  }, [presentations, query, subjectFilter])

  const sections = useMemo((): QueueSection[] => {
    if (filtered.length === 0) return []

    if (subjectFilter !== 'all') {
      const subject = getSubject(subjectFilter)
      return [{ id: subject.id, title: subject.label, items: sortPinnedFirst(filtered, pinned) }]
    }

    const pinSet = new Set(pinned)
    const result: QueueSection[] = []
    const pinnedItems = filtered.filter((item) => pinSet.has(item.slug))
    if (pinnedItems.length > 0) {
      result.push({ id: 'pinned', title: 'Закреплено', items: pinnedItems })
    }

    for (const subject of SUBJECTS) {
      const items = filtered.filter((item) => item.subjectId === subject.id && !pinSet.has(item.slug))
      if (items.length === 0) continue
      result.push({ id: subject.id, title: subject.label, items })
    }
    return result
  }, [filtered, pinned, subjectFilter])

  const syncInfo = syncMeta(syncHealth)

  const indexedSections = useMemo(() => {
    let offset = 0
    return sections.map((section) => {
      const withIndex = section.items.map((item, i) => ({ item, index: offset + i }))
      offset += section.items.length
      return { ...section, withIndex }
    })
  }, [sections])

  return (
    <main className="catalog-ambient min-h-screen text-[#f5f5f7] selection:bg-white/20">
      <div className="mx-auto w-full max-w-5xl px-5 pt-5 pb-24 sm:px-8 sm:pt-7">
        <header className="sticky top-4 z-30 flex justify-center">
          <nav
            aria-label="Навигация"
            className="liquid-pill flex w-full max-w-xl items-center justify-between gap-2 rounded-full px-3 py-2 sm:px-4"
          >
            <a
              href="#top"
              className="rounded-full px-3 py-1 text-sm font-semibold tracking-tight text-white transition-colors hover:bg-white/[0.08]"
            >
              Deck
            </a>

            <div className="flex items-center gap-1.5">
              <a
                href="#queue"
                className="rounded-full px-3 py-1 text-xs font-medium text-white/70 transition-colors hover:bg-white/[0.08] hover:text-white sm:text-sm"
              >
                Очередь
              </a>
              <span className="text-xs text-white/20" aria-hidden="true">
                ·
              </span>
              <span
                title={syncInfo.title}
                aria-label={syncInfo.title}
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] text-white/60"
              >
                <span className={`h-1.5 w-1.5 rounded-full ${syncInfo.dotClass}`} aria-hidden="true" />
                <span>{syncInfo.label}</span>
              </span>
            </div>

            <button
              type="button"
              onClick={focusSearch}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs text-white/75 transition-colors hover:bg-white/[0.12] hover:text-white"
            >
              <span>Поиск</span>
              <kbd className="font-mono text-[10px] text-white/45">⌘K</kbd>
            </button>
          </nav>
        </header>

        <section id="top" className="rise-in mx-auto mt-14 max-w-3xl text-center sm:mt-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-xs font-medium tracking-wide text-white/65">
            <span className="h-1.5 w-1.5 rounded-full bg-white/70" aria-hidden="true" />
            Проектор · Телефон · Офлайн
          </p>

          <h1 className="apple-headline mt-6 text-6xl leading-[0.98] font-semibold tracking-[-0.045em] sm:text-7xl lg:text-8xl">
            Deck
          </h1>

          <p className="mt-4 text-2xl leading-snug font-medium tracking-[-0.02em] text-white/80 sm:text-3xl">
            Презентации для проектора
          </p>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/50 sm:text-lg">
            На компьютере — слайды в полный экран. На телефоне — текст доклада с синхронизацией в реальном
            времени.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#queue" className="apple-btn-primary rounded-full px-6 py-2.5 text-sm font-medium">
              Открыть очередь
            </a>
            <button
              type="button"
              onClick={focusSearch}
              className="liquid-btn rounded-full px-5 py-2.5 text-sm font-medium"
            >
              Найти презентацию
            </button>
          </div>
        </section>

        <section className="rise-in-delay mx-auto mt-12 max-w-4xl sm:mt-16">
          <StageMark />
        </section>

        {continueItem ? (
          <section className="rise-in-delay mx-auto mt-8 max-w-4xl">
            <Link
              to={`/p/${continueItem.meta.slug}?s=${continueItem.slide}`}
              className="liquid-pill group flex flex-wrap items-center justify-between gap-4 rounded-2xl px-5 py-4 transition-all hover:border-white/25 hover:bg-white/[0.09]"
              aria-label={`Продолжить ${continueItem.meta.title}`}
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{
                    backgroundColor: getThemeAccent(continueItem.meta.theme),
                    boxShadow: `0 0 12px ${getThemeAccent(continueItem.meta.theme)}80`,
                  }}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-medium tracking-wider text-white/45 uppercase">
                    Продолжить
                  </p>
                  <p className="mt-0.5 truncate text-base font-medium text-white group-hover:text-white sm:text-lg">
                    {continueItem.meta.title}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2 font-mono text-xs text-white/60 sm:text-sm">
                <span>слайд {String(continueItem.slide).padStart(2, '0')}</span>
                <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                  →
                </span>
              </div>
            </Link>
          </section>
        ) : null}

        <section id="queue" className="mx-auto mt-20 max-w-4xl scroll-mt-24 sm:mt-24">
          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.025em] text-white">Очередь</h2>
              <p className="mt-1 font-mono text-xs text-white/45">
                {String(filtered.length).padStart(2, '0')} из{' '}
                {String(presentations.length).padStart(2, '0')}
                {pinned.length > 0 ? ` · закреплено ${pinned.length}` : ''}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <label className="relative block flex-1 sm:w-64 sm:flex-none">
                <span className="sr-only">Фильтр презентаций</span>
                <input
                  ref={filterRef}
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Название, автор или предмет…"
                  className="liquid-pill w-full rounded-full px-4 py-2 text-sm text-white outline-none placeholder:text-white/35 focus:border-white/30"
                />
              </label>

              <div
                role="group"
                aria-label="Вид списка"
                className="inline-flex rounded-full border border-white/10 bg-white/[0.04] p-0.5"
              >
                <button
                  type="button"
                  aria-pressed={view === 'list'}
                  onClick={() => setView('list')}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    view === 'list'
                      ? 'bg-white/[0.15] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25)]'
                      : 'text-white/55 hover:text-white/85'
                  }`}
                >
                  Список
                </button>
                <button
                  type="button"
                  aria-pressed={view === 'grid'}
                  onClick={() => setView('grid')}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    view === 'grid'
                      ? 'bg-white/[0.15] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25)]'
                      : 'text-white/55 hover:text-white/85'
                  }`}
                >
                  Плитки
                </button>
              </div>
            </div>
          </div>

          <div
            role="group"
            aria-label="Предметы"
            className="mb-6 flex flex-wrap gap-2"
          >
            <button
              type="button"
              aria-pressed={subjectFilter === 'all'}
              onClick={() => setSubjectFilter('all')}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                subjectFilter === 'all'
                  ? 'border-white/25 bg-white/15 text-white'
                  : 'border-white/10 bg-white/[0.04] text-white/60 hover:border-white/20 hover:text-white/90'
              }`}
            >
              Все
            </button>
            {SUBJECTS.map((subject) => (
              <button
                key={subject.id}
                type="button"
                aria-pressed={subjectFilter === subject.id}
                onClick={() => setSubjectFilter(subject.id)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                  subjectFilter === subject.id
                    ? 'border-white/25 bg-white/15 text-white'
                    : 'border-white/10 bg-white/[0.04] text-white/60 hover:border-white/20 hover:text-white/90'
                }`}
              >
                {subject.label}
              </button>
            ))}
          </div>

          {indexedSections.length === 0 ? (
            <div className="liquid-panel rounded-[24px] px-6 py-12 text-center text-sm text-white/55">
              Ничего
            </div>
          ) : (
            <div className="flex flex-col gap-8">
              {indexedSections.map((section) => {
                const body =
                  view === 'list' ? (
                    <div className="liquid-panel overflow-hidden rounded-[24px]">
                      <ul className="divide-y divide-white/[0.07]">
                        {section.withIndex.map(({ item, index }) => (
                          <ListRow
                            key={item.slug}
                            item={item}
                            index={index}
                            pinned={pinned}
                            onTogglePin={handleTogglePin}
                          />
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {section.withIndex.map(({ item, index }) => (
                        <GridCard
                          key={item.slug}
                          item={item}
                          index={index}
                          pinned={pinned}
                          onTogglePin={handleTogglePin}
                        />
                      ))}
                    </ul>
                  )

                return (
                  <section key={section.id} aria-labelledby={`subject-${section.id}`}>
                    <div className="mb-3 flex items-baseline justify-between gap-3 px-1">
                      <h3
                        id={`subject-${section.id}`}
                        className="text-sm font-semibold tracking-[-0.01em] text-white/85 sm:text-base"
                      >
                        {section.title}
                      </h3>
                      <span className="font-mono text-[11px] text-white/40">
                        {String(section.items.length).padStart(2, '0')}
                      </span>
                    </div>
                    {body}
                  </section>
                )
              })}
            </div>
          )}
        </section>

        <CatalogFooter />
      </div>
    </main>
  )
}
