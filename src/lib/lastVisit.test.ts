import { afterEach, describe, expect, it } from 'vitest'
import { LAST_VISIT_KEY, readLastVisit, writeLastVisit } from './lastVisit'

afterEach(() => {
  localStorage.removeItem(LAST_VISIT_KEY)
})

describe('lastVisit', () => {
  it('returns null when empty', () => {
    expect(readLastVisit()).toBeNull()
  })

  it('returns null when corrupt', () => {
    localStorage.setItem(LAST_VISIT_KEY, '{not-json')
    expect(readLastVisit()).toBeNull()
  })

  it('round-trips a visit', () => {
    writeLastVisit({ slug: 'welcome', slide: 2, at: 1_700_000_000_000 })
    expect(readLastVisit()).toEqual({ slug: 'welcome', slide: 2, at: 1_700_000_000_000 })
  })

  it('rejects incomplete payloads', () => {
    localStorage.setItem(LAST_VISIT_KEY, JSON.stringify({ slug: 'welcome' }))
    expect(readLastVisit()).toBeNull()
  })
})
