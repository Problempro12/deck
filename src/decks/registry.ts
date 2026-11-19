import type { DeckDefinition } from '../types'
import { welcomeDeck } from './welcome'

const decks: Record<string, DeckDefinition> = {
  [welcomeDeck.slug]: welcomeDeck,
}

export function getDeck(slug: string): DeckDefinition | undefined {
  return decks[slug]
}
