export const PINNED_DECKS_KEY = 'deck:pinned'

export function readPinnedDecks(): string[] {
  try {
    const raw = localStorage.getItem(PINNED_DECKS_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    const seen = new Set<string>()
    const result: string[] = []
    for (const item of parsed) {
      if (typeof item === 'string' && item.length > 0 && !seen.has(item)) {
        seen.add(item)
        result.push(item)
      }
    }
    return result
  } catch {
    return []
  }
}

export function writePinnedDecks(slugs: string[]): void {
  try {
    localStorage.setItem(PINNED_DECKS_KEY, JSON.stringify(slugs))
  } catch {
    /* ignore storage errors */
  }
}

export function togglePinnedDeck(current: string[], slug: string): string[] {
  if (current.includes(slug)) {
    return current.filter((item) => item !== slug)
  }
  return [slug, ...current]
}
