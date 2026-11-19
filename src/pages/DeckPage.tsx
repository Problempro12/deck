import { Link, useParams } from 'react-router-dom'
import { SlideStage } from '../components/SlideStage'
import { getDeck } from '../decks/registry'
import { NotFoundPage } from './NotFoundPage'

export function DeckPage() {
  const { slug = '' } = useParams()
  const deck = getDeck(slug)

  if (!deck) {
    return <NotFoundPage />
  }

  return (
    <div className="relative">
      <Link
        to="/"
        className="absolute top-3 left-4 z-10 rounded-md bg-black/40 px-2 py-1 text-xs text-white/80 backdrop-blur hover:bg-black/60"
      >
        ← Каталог
      </Link>
      <SlideStage title={deck.title} slides={deck.slides} aspect={deck.aspect} />
    </div>
  )
}
