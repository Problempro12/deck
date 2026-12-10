import { describe, expect, it } from 'vitest'
import {
  formatPresentationDate,
  getSubject,
  listPresentations,
  SUBJECTS,
} from './presentations'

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

  it('assigns a known subject to every presentation', () => {
    const ids = new Set(SUBJECTS.map((item) => item.id))
    for (const item of listPresentations()) {
      expect(ids.has(item.subjectId)).toBe(true)
      expect(getSubject(item.subjectId).label.length).toBeGreaterThan(0)
    }
  })

  it('keeps a stable subject shelf order', () => {
    expect(SUBJECTS.map((item) => item.id)).toEqual([
      'history',
      'statehood',
      'russian',
      'rhetoric',
      'economics',
      'ai',
      'demo',
    ])
  })

  it('puts katastrofy under economics and history trio under history', () => {
    const bySlug = Object.fromEntries(listPresentations().map((item) => [item.slug, item]))
    expect(bySlug['ekonomika-katastrof']?.subjectId).toBe('economics')
    expect(bySlug['speranskiy-arakcheev']?.subjectId).toBe('history')
    expect(bySlug['lichnost-aleksandra-i']?.subjectId).toBe('history')
    expect(bySlug['ekaterina-nauka-kultura']?.subjectId).toBe('history')
  })
})

describe('formatPresentationDate', () => {
  it('formats ISO date in Russian', () => {
    expect(formatPresentationDate('2026-11-19')).toMatch(/2026/)
    expect(formatPresentationDate('2026-11-19')).toMatch(/19/)
  })
})
