import { describe, expect, it } from 'vitest'
import { getDeck } from './registry'

describe('getDeck', () => {
  it('returns the welcome demo deck', () => {
    const deck = getDeck('welcome')
    expect(deck?.title).toBe('Добро пожаловать в Deck')
    expect(deck?.slides.length).toBeGreaterThan(0)
  })

  it('returns undefined for unknown slug', () => {
    expect(getDeck('no-such-deck')).toBeUndefined()
  })
})
