import type { DeckDefinition } from '../types'
import { disasterDeck } from './katastrofy-ekonomika'
import { jargonDeck } from './kompyuternyy-zhargon'
import { welcomeDeck } from './welcome'

const decks: Record<string, DeckDefinition> = {
  [welcomeDeck.slug]: welcomeDeck,
  [jargonDeck.slug]: jargonDeck,
  [disasterDeck.slug]: disasterDeck,
}

export function getDeck(slug: string): DeckDefinition | undefined {
  return decks[slug]
}
