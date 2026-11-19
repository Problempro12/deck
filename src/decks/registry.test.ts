import { describe, expect, it } from 'vitest'
import { getDeck } from './registry'

describe('getDeck', () => {
  it('returns the welcome demo deck', () => {
    const deck = getDeck('welcome')
    expect(deck?.title).toBe('Добро пожаловать в Deck')
    expect(deck?.slides.length).toBeGreaterThan(0)
  })

  it('returns the computer jargon deck with speaker notes', () => {
    const deck = getDeck('kompyuternyy-zhargon')
    expect(deck?.title).toBe('Компьютерный жаргон')
    expect(deck?.slides.length).toBeGreaterThanOrEqual(10)
    expect(deck?.slides[0]?.notes).toMatch(/Кочергин/)
  })


  it('returns undefined for unknown slug', () => {
    expect(getDeck('no-such-deck')).toBeUndefined()
  })
})
