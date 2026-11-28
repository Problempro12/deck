import { useCallback, useEffect, useMemo } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { SlideStage } from '../components/SlideStage'
import { getDeck } from '../decks/registry'
import { useLinkLamp } from '../hooks/useLinkLamp'
import { useSlideSync } from '../hooks/useSlideSync'
import { writeLastVisit } from '../lib/lastVisit'
import { parseSlideParam, toSlideParam } from '../lib/slideIndex'
import { deckHasNotes } from '../types'
import { NotFoundPage } from './NotFoundPage'

export function DeckPage() {
  const { slug = '' } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const deck = getDeck(slug)

  const total = deck?.slides.length ?? 0

  const index = useMemo(() => {
    const fromQuery = searchParams.get('s')
    const fromHash =
      typeof window !== 'undefined' ? window.location.hash.replace(/^#/, '') : null
    return parseSlideParam(fromQuery ?? fromHash, total)
  }, [searchParams, total])

  const onIndexChange = useCallback(
    (next: number) => {
      const params = new URLSearchParams(searchParams)
      params.set('s', toSlideParam(next))
      setSearchParams(params, { replace: true })
    },
    [searchParams, setSearchParams],
  )

  useSlideSync({
    roomId: slug,
    slug,
    index,
    enabled: Boolean(deck),
    onRemoteIndex: onIndexChange,
  })

  useLinkLamp(slug, 'projector', Boolean(deck))

  useEffect(() => {
    if (!deck) return
    if (!searchParams.get('s') && total > 0) {
      const params = new URLSearchParams(searchParams)
      params.set('s', toSlideParam(index))
      setSearchParams(params, { replace: true })
    }
  }, [deck, index, searchParams, setSearchParams, total])

  useEffect(() => {
    if (!deck) return
    document.title = `${deck.title} — Deck`
    const description =
      deck.description ?? `Презентация «${deck.title}» на deck.kpit.pw`
    setMeta('description', description)
    setMeta('og:title', `${deck.title} — Deck`, 'property')
    setMeta('og:description', description, 'property')
    setMeta('og:url', `https://deck.kpit.pw/p/${deck.slug}`, 'property')
  }, [deck])

  useEffect(() => {
    if (!deck || total <= 0) return
    writeLastVisit({ slug: deck.slug, slide: index + 1, at: Date.now() })
  }, [deck, index, total])

  if (!deck) {
    return <NotFoundPage />
  }

  const notesHref = `/p/${deck.slug}/notes?s=${toSlideParam(index)}`

  return (
    <div className="relative">
      <div className="absolute top-3 right-4 left-4 z-10 flex items-center justify-between gap-2">
        <Link
          to="/"
          className="rounded-md border border-hairline bg-ink-card/90 px-2.5 py-1 font-mono text-xs text-paper-dim transition-colors hover:text-paper"
        >
          ← Очередь
        </Link>
        {deckHasNotes(deck) ? (
          <Link
            to={notesHref}
            className="rounded-md bg-accent px-2.5 py-1 text-xs font-medium text-accent-ink transition-colors hover:bg-accent/90"
          >
            Доклад на телефон
          </Link>
        ) : null}
      </div>
      <SlideStage
        title={deck.title}
        slides={deck.slides}
        aspect={deck.aspect}
        theme={deck.theme}
        index={index}
        onIndexChange={onIndexChange}
      />
      <p className="pointer-events-none absolute bottom-16 left-1/2 z-10 -translate-x-1/2 font-mono text-[10px] text-white/35">
        пульт: телефон в докладе листает эти слайды
      </p>
    </div>
  )
}

function setMeta(name: string, content: string, attr: 'name' | 'property' = 'name') {
  let node = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`)
  if (!node) {
    node = document.createElement('meta')
    node.setAttribute(attr, name)
    document.head.appendChild(node)
  }
  node.content = content
}
