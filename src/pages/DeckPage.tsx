import { useCallback, useEffect, useMemo } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { SlideStage } from '../components/SlideStage'
import { getDeck } from '../decks/registry'
import { parseSlideParam, toSlideParam } from '../lib/slideIndex'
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

  if (!deck) {
    return <NotFoundPage />
  }

  return (
    <div className="relative">
      <Link
        to="/"
        className="absolute top-3 left-4 z-10 rounded-md border border-hairline bg-ink-card/90 px-2.5 py-1 font-mono text-xs text-paper-dim transition-colors hover:text-paper"
      >
        ← Очередь
      </Link>
      <SlideStage
        title={deck.title}
        slides={deck.slides}
        aspect={deck.aspect}
        theme={deck.theme}
        index={index}
        onIndexChange={onIndexChange}
      />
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
