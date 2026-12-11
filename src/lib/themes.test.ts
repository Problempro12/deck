import { describe, expect, it } from 'vitest'
import { DECK_THEMES, getTheme, getThemeAccent, type DeckThemeId } from './themes'

describe('getTheme', () => {
  it('defaults to dark-academic', () => {
    expect(getTheme(undefined).id).toBe('dark-academic')
  })

  it('resolves code-demo', () => {
    expect(getTheme('code-demo').label).toBe('Code demo')
  })
})

describe('getThemeAccent', () => {
  const expected: Record<DeckThemeId, string> = {
    'dark-academic': '#e2b13c',
    'light-seminar': '#8a6a12',
    'code-demo': '#5eead4',
    'loss-ledger': '#ff5a3c',
    'court-gold': '#e4c27a',
    'north-frost': '#9fd0ff',
    'iron-pair': '#e0a45a',
    'state-seal': '#d8b26a',
    'light-gorny': '#104862',
    borehole: '#d9a23b',
  }

  it('returns the hex for every theme', () => {
    for (const id of Object.keys(DECK_THEMES) as DeckThemeId[]) {
      expect(getThemeAccent(id)).toBe(expected[id])
    }
  })

  it('defaults like getTheme', () => {
    expect(getThemeAccent(undefined)).toBe('#e2b13c')
  })
})
