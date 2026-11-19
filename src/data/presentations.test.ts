import { describe, expect, it } from 'vitest'
import { formatPresentationDate, listPresentations } from './presentations'

describe('listPresentations', () => {
  it('returns items sorted by date descending', () => {
    const list = listPresentations()
    expect(list.length).toBeGreaterThan(0)
    for (let i = 1; i < list.length; i += 1) {
      expect(list[i - 1].date >= list[i].date).toBe(true)
    }
  })

  it('includes title and date for catalog', () => {
    const welcome = listPresentations().find((item) => item.slug === 'welcome')
    expect(welcome?.title).toBe('Добро пожаловать в Deck')
    expect(welcome?.date).toBe('2026-11-19')
  })
})

describe('formatPresentationDate', () => {
  it('formats ISO date in Russian', () => {
    expect(formatPresentationDate('2026-11-19')).toMatch(/2026/)
    expect(formatPresentationDate('2026-11-19')).toMatch(/19/)
  })
})
