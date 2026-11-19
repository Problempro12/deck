import { describe, expect, it } from 'vitest'
import { getTheme } from './themes'

describe('getTheme', () => {
  it('defaults to dark-academic', () => {
    expect(getTheme(undefined).id).toBe('dark-academic')
  })

  it('resolves code-demo', () => {
    expect(getTheme('code-demo').label).toBe('Code demo')
  })
})
