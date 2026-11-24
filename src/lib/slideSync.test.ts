import { describe, expect, it } from 'vitest'
import { lampFromPeer } from './slideSync'

const now = 10_000

describe('lampFromPeer', () => {
  it('is green when the computer pinged recently', () => {
    expect(
      lampFromPeer({ projector: now - 1000, phone: now }, 'phone', true, now),
    ).toBe('live')
  })

  it('stays yellow while the computer has not opened the deck', () => {
    expect(lampFromPeer({ projector: 0, phone: now }, 'phone', true, now)).toBe('connecting')
  })

  it('returns to yellow when the computer ping is stale', () => {
    expect(
      lampFromPeer({ projector: now - 20_000, phone: now }, 'phone', true, now),
    ).toBe('connecting')
  })

  it('is red when the sync API is unreachable', () => {
    expect(
      lampFromPeer({ projector: now, phone: now }, 'phone', false, now),
    ).toBe('down')
  })
})
