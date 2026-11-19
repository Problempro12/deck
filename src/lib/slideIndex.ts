/** Parse 1-based slide index from `?s=` or `#n`. Returns 0-based index. */
export function parseSlideParam(raw: string | null | undefined, total: number): number {
  if (total <= 0) return 0
  if (!raw) return 0

  const value = Number.parseInt(raw.replace(/^#/, ''), 10)
  if (!Number.isFinite(value)) return 0

  return clampSlideIndex(value - 1, total)
}

export function clampSlideIndex(index: number, total: number): number {
  if (total <= 0) return 0
  return Math.min(Math.max(index, 0), total - 1)
}

/** 1-based slide number for URL. */
export function toSlideParam(index: number): string {
  return String(index + 1)
}
