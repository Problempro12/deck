export const LAST_VISIT_KEY = 'deck:last'

export type LastVisit = {
  slug: string
  /** 1-based slide index, same as ?s= */
  slide: number
  at: number
}

function isLastVisit(value: unknown): value is LastVisit {
  if (!value || typeof value !== 'object') return false
  const v = value as Record<string, unknown>
  return (
    typeof v.slug === 'string' &&
    v.slug.length > 0 &&
    typeof v.slide === 'number' &&
    Number.isFinite(v.slide) &&
    v.slide >= 1 &&
    typeof v.at === 'number' &&
    Number.isFinite(v.at)
  )
}

export function readLastVisit(): LastVisit | null {
  try {
    const raw = localStorage.getItem(LAST_VISIT_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    return isLastVisit(parsed) ? parsed : null
  } catch {
    return null
  }
}

export function writeLastVisit(visit: LastVisit): void {
  if (!isLastVisit(visit)) return
  try {
    localStorage.setItem(LAST_VISIT_KEY, JSON.stringify(visit))
  } catch {
    /* private mode / quota — ignore */
  }
}
