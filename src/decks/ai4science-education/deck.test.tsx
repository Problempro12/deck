import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { SlideMetaContext } from '../../components/SlideMeta'
import { ai4Deck } from './index'
import { C, CANVAS, MINUTES, SECTIONS } from './kit'

const SOURCES = import.meta.glob<string>('./{kit,figures,slides}/**/*.{ts,tsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
})

function textOf(node: Parameters<typeof renderToStaticMarkup>[0], index: number) {
  const ids = ai4Deck.slides.map((s) => s.id)
  const html = renderToStaticMarkup(
    <SlideMetaContext.Provider value={{ index, total: ids.length, ids }}>{node}</SlideMetaContext.Provider>,
  )
  return html
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) =>
    v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4,
  )
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

describe('ai4science-education deck', () => {
  it('has a fixed canvas, unique ids and no speaker notes', () => {
    expect(ai4Deck.canvas).toEqual({ width: CANVAS.width, height: CANVAS.height })
    const ids = ai4Deck.slides.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(ids[0]).toBe('title')
    expect(ids.length).toBeGreaterThanOrEqual(20)
    expect(ai4Deck.slides.every((s) => !s.notes)).toBe(true)
  })

  it('has a minute and section anchor for the navigator', () => {
    const ids = ai4Deck.slides.map((s) => s.id)
    for (const section of SECTIONS) expect(ids).toContain(section.first)
    for (const id of Object.keys(MINUTES)) expect(ids).toContain(id)
    const minutes = ids.filter((id) => id in MINUTES).map((id) => MINUTES[id])
    expect([...minutes].sort((a, b) => a - b)).toEqual(minutes)
  })

  it('never uses small type', () => {
    expect(Object.keys(SOURCES).length).toBeGreaterThan(8)
    for (const [file, src] of Object.entries(SOURCES)) {
      expect(src, file).not.toMatch(/\btext-(xs|sm|base|lg|xl)\b/)
      for (const m of src.matchAll(/fontSize[:=]\s*\{?\s*(\d+)\b/g)) {
        expect(Number(m[1]), `${file}: ${m[0]}`).toBeGreaterThanOrEqual(18)
      }
    }
  })

  it('keeps slide copy short and in a human voice', () => {
    const banned = [/ключев/i, /важно отметить/i, /стоит отметить/i, /в современном мире/i, /таким образом/i, /инновацион/i, /комплексн/i, /передов/i]
    ai4Deck.slides.forEach((slide, i) => {
      if (slide.id === 'title' || slide.id === 'sources') return
      const text = textOf(slide.content, i)
      const words = text.split(' ').filter(Boolean).length
      expect(words, `${slide.id}: ${words} слов`).toBeLessThanOrEqual(70)
      expect((text.match(/—/g) ?? []).length, `${slide.id}: тире`).toBeLessThanOrEqual(1)
      for (const re of banned) expect(text, slide.id).not.toMatch(re)
    })
  })

  it('states the verified numbers of the case studies', () => {
    const text = (id: string) => {
      const i = ai4Deck.slides.findIndex((s) => s.id === id)
      return textOf(ai4Deck.slides[i].content, i)
    }
    expect(text('hook')).toMatch(/41/)
    expect(text('hook')).toMatch(/58/)
    expect(text('correction')).toMatch(/41/)
    expect(text('correction')).toMatch(/36/)
    expect(text('correction')).toMatch(/57/)
    expect(text('gnome')).toMatch(/736/)
    expect(text('backward')).toMatch(/48/)
    expect(text('backward')).toMatch(/127/)
  })

  it('keeps text colours readable on their backgrounds', () => {
    const light: [string, string][] = [
      [C.ink, C.chalk],
      [C.mute, C.chalk],
      [C.malachite, C.chalk],
      [C.azurite, C.chalk],
    ]
    const dark: [string, string][] = [
      [C.onDark, C.graphite],
      [C.onDarkMute, C.graphite],
      [C.ochre, C.graphite],
      [C.malachiteSoft, C.graphite],
      [C.cinnabarSoft, C.graphite],
      [C.azuriteSoft, C.graphite],
    ]
    for (const [fg, bg] of [...light, ...dark]) expect(contrast(fg, bg), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5)
  })
})
