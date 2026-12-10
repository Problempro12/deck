import type { DeckDefinition } from '../types'
import { alexanderDeck } from './aleksandr-i'
import { presidentDeck } from './prezident-rf'
import { pairDeck } from './speranskiy-arakcheev'
import { catherineDeck } from './ekaterina-nauka'
import { disasterDeck } from './katastrofy-ekonomika'
import { jargonDeck } from './kompyuternyy-zhargon'
import { acquaintanceDeck } from './tehnologiya-znakomstva'
import { ai4Deck } from './ai4science-education'
import { welcomeDeck } from './welcome'

const decks: Record<string, DeckDefinition> = {
  [welcomeDeck.slug]: welcomeDeck,
  [jargonDeck.slug]: jargonDeck,
  [disasterDeck.slug]: disasterDeck,
  [catherineDeck.slug]: catherineDeck,
  [alexanderDeck.slug]: alexanderDeck,
  [pairDeck.slug]: pairDeck,
  [presidentDeck.slug]: presidentDeck,
  [acquaintanceDeck.slug]: acquaintanceDeck,
  [ai4Deck.slug]: ai4Deck,
}

export function getDeck(slug: string): DeckDefinition | undefined {
  return decks[slug]
}
