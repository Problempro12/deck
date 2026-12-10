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


  it('returns the disaster economics deck with a bibliography', () => {
    const deck = getDeck('ekonomika-katastrof')
    expect(deck?.theme).toBe('loss-ledger')
    expect(deck?.slides.length).toBeGreaterThanOrEqual(12)
    expect(deck?.slides[0]?.notes).toMatch(/Тимкина/)
    expect(deck?.slides.at(-1)?.notes).toMatch(/EM-DAT/)
  })

  it('returns the Catherine science and culture deck', () => {
    const deck = getDeck('ekaterina-nauka-kultura')
    expect(deck?.theme).toBe('court-gold')
    expect(deck?.slides.length).toBeGreaterThanOrEqual(12)
    expect(deck?.slides[0]?.notes).toMatch(/Кочергин/)
    expect(deck?.slides[0]?.notes).toMatch(/ММ-26-1/)
    expect(deck?.slides.at(-1)?.notes).toMatch(/Мадариага/)
  })

  it('returns the Alexander I personality deck', () => {
    const deck = getDeck('lichnost-aleksandra-i')
    expect(deck?.theme).toBe('north-frost')
    expect(deck?.slides.length).toBeGreaterThanOrEqual(12)
    expect(deck?.slides[0]?.notes).toMatch(/Кочергин/)
    expect(deck?.slides[0]?.notes).toMatch(/ММ-26-1/)
    expect(deck?.slides.at(-1)?.notes).toMatch(/Шильдер/)
  })

  it('returns the Speransky and Arakcheev deck', () => {
    const deck = getDeck('speranskiy-arakcheev')
    expect(deck?.theme).toBe('iron-pair')
    expect(deck?.slides.length).toBeGreaterThanOrEqual(12)
    expect(deck?.slides[0]?.notes).toMatch(/Кочергин/)
    expect(deck?.slides[0]?.notes).toMatch(/ММ-26-1/)
    expect(deck?.slides.at(-1)?.notes).toMatch(/Томсинов/)
  })

  it('returns the President RF powers deck with duplicated Gorny title slide', () => {
    const deck = getDeck('prezident-rf')
    expect(deck?.theme).toBe('state-seal')
    expect(deck?.slides.length).toBe(13)
    expect(deck?.slides[0]?.id).toBe('title')
    expect(deck?.slides.at(-1)?.id).toBe('title-end')
    expect(deck?.slides[0]?.notes).toMatch(/Кочергин/)
    expect(deck?.slides[0]?.notes).toMatch(/ММ-26-1/)
    expect(deck?.slides.at(-2)?.notes).toMatch(/Авакьян/)
  })

  it('returns the acquaintance technology deck for Timkina', () => {
    const deck = getDeck('tehnologiya-znakomstva')
    expect(deck?.theme).toBe('light-gorny')
    expect(deck?.slides.length).toBeGreaterThanOrEqual(12)
    expect(deck?.slides[0]?.id).toBe('title')
    expect(deck?.slides[0]?.notes).toMatch(/Тимкина/)
    expect(deck?.slides[0]?.notes).toMatch(/НТ-26-4/)
    expect(deck?.slides.at(-1)?.notes).toMatch(/Гофман/)
  })

  it('returns the AI4Science and AI4Education lecture deck without speaker notes', () => {
    const deck = getDeck('ai4science-education')
    expect(deck?.theme).toBe('light-gorny')
    expect(deck?.subjectId).toBe('ai')
    expect(deck?.slides.length).toBeGreaterThanOrEqual(28)
    expect(deck?.slides[0]?.id).toBe('title')
    expect(deck?.slides.every((slide) => !slide.notes)).toBe(true)
    expect(deck?.title).toMatch(/AI4Science/)
  })

  it('returns undefined for unknown slug', () => {
    expect(getDeck('no-such-deck')).toBeUndefined()
  })
})
