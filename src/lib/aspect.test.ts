import { describe, expect, it } from 'vitest'
import { aspectRatioValue } from './aspect'

describe('aspectRatioValue', () => {
  it('defaults to 16:9', () => {
    expect(aspectRatioValue()).toBe('16 / 9')
  })

  it('returns 4 / 3 for 4:3', () => {
    expect(aspectRatioValue('4:3')).toBe('4 / 3')
  })
})
