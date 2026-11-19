import type { DeckDefinition } from '../types'
import { jargonDeck } from './kompyuternyy-zhargon'
import { welcomeDeck } from './welcome'

const decks: Record<string, DeckDefinition> = {
  [welcomeDeck.slug]: welcomeDeck,
  [jargonDeck.slug]: jargonDeck,
}

export function getDeck(slug: string): DeckDefinition | undefined {
  return decks[slug]
}
