import { afterEach, describe, expect, it } from 'vitest'
import {
  PINNED_DECKS_KEY,
  readPinnedDecks,
  togglePinnedDeck,
  writePinnedDecks,
} from './pinnedDecks'

afterEach(() => {
  localStorage.removeItem(PINNED_DECKS_KEY)
})

describe('pinnedDecks', () => {
  it('returns empty array when storage is empty or corrupt', () => {
    expect(readPinnedDecks()).toEqual([])
    localStorage.setItem(PINNED_DECKS_KEY, '{bad')
    expect(readPinnedDecks()).toEqual([])
  })

  it('deduplicates and ignores invalid entries', () => {
    localStorage.setItem(PINNED_DECKS_KEY, JSON.stringify(['a', '', 42, 'a', 'b']))
    expect(readPinnedDecks()).toEqual(['a', 'b'])
  })

  it('toggles pin state cleanly', () => {
    const once = togglePinnedDeck([], 'welcome')
    expect(once).toEqual(['welcome'])
    const twice = togglePinnedDeck(once, 'jargon')
    expect(twice).toEqual(['jargon', 'welcome'])
    expect(togglePinnedDeck(twice, 'welcome')).toEqual(['jargon'])
  })

  it('round-trips through localStorage', () => {
    writePinnedDecks(['ekaterina-nauka-kultura'])
    expect(readPinnedDecks()).toEqual(['ekaterina-nauka-kultura'])
  })
})
