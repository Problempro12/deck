import { describe, expect, it } from 'vitest'
import { clampSlideIndex, parseSlideParam, toSlideParam } from './slideIndex'

describe('parseSlideParam', () => {
  it('parses 1-based query/hash into 0-based index', () => {
    expect(parseSlideParam('3', 5)).toBe(2)
    expect(parseSlideParam('#2', 5)).toBe(1)
  })

  it('clamps out of range and ignores junk', () => {
    expect(parseSlideParam('99', 4)).toBe(3)
    expect(parseSlideParam('0', 4)).toBe(0)
    expect(parseSlideParam('abc', 4)).toBe(0)
    expect(parseSlideParam(null, 4)).toBe(0)
  })
})

describe('clampSlideIndex / toSlideParam', () => {
  it('round-trips', () => {
    expect(toSlideParam(clampSlideIndex(2, 5))).toBe('3')
  })
})
