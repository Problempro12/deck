import { contours } from 'd3-contour'

type Ring = number[][]
type MultiPolygon = Ring[][]

function toPath(multi: MultiPolygon, sx: number, sy: number): string {
  let d = ''
  for (const polygon of multi) {
    for (const ring of polygon) {
      ring.forEach(([x, y], i) => {
        d += `${i === 0 ? 'M' : 'L'}${(x * sx).toFixed(1)} ${(y * sy).toFixed(1)}`
      })
      d += 'Z'
    }
  }
  return d
}

export type FieldOptions = {
  width: number
  height: number
  /** Число ячеек по горизонтали: чем больше, тем глаже линии */
  cols?: number
  levels?: number
}

/** Изолинии скалярного поля f(u, v), u и v от 0 до 1. Возвращает SVG-пути. */
export function contourPaths(
  field: (u: number, v: number) => number,
  { width, height, cols = 140, levels = 14 }: FieldOptions,
): string[] {
  const rows = Math.max(2, Math.round((cols * height) / width))
  const values: number[] = new Array(cols * rows)
  let lo = Infinity
  let hi = -Infinity
  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < cols; x += 1) {
      const v = field(x / (cols - 1), y / (rows - 1))
      values[y * cols + x] = v
      if (v < lo) lo = v
      if (v > hi) hi = v
    }
  }
  const thresholds = Array.from({ length: levels }, (_, i) => lo + ((i + 1) / (levels + 1)) * (hi - lo))
  const generator = contours().size([cols, rows]).thresholds(thresholds)
  const sx = width / cols
  const sy = height / rows
  return generator(values)
    .map((geometry) => toPath(geometry.coordinates as MultiPolygon, sx, sy))
    .filter((d) => d.length > 0)
}

function blob(u: number, v: number, cx: number, cy: number, sx: number, sy: number, a: number): number {
  const dx = (u - cx) / sx
  const dy = (v - cy) / sy
  return a * Math.exp(-(dx * dx + dy * dy))
}

/** Три «ландшафта» для фона разделов. Поле детерминировано, без случайных чисел. */
export const BACKDROPS: Record<'a' | 'b' | 'c', (u: number, v: number) => number> = {
  a: (u, v) =>
    blob(u, v, 0.78, 0.28, 0.26, 0.34, 1) +
    blob(u, v, 0.35, 0.8, 0.3, 0.28, 0.7) +
    0.06 * Math.sin(u * 7 + v * 3),
  b: (u, v) =>
    blob(u, v, 0.18, 0.7, 0.3, 0.36, 1) +
    blob(u, v, 0.72, 0.2, 0.22, 0.3, 0.8) +
    0.05 * Math.cos(u * 6 - v * 5),
  c: (u, v) =>
    blob(u, v, 0.5, 0.5, 0.45, 0.14, 1) +
    blob(u, v, 0.15, 0.2, 0.2, 0.3, 0.6) +
    blob(u, v, 0.88, 0.85, 0.22, 0.26, 0.7) +
    0.05 * Math.sin(u * 5 + v * 6),
}

const cache = new Map<string, string[]>()

export function backdropPaths(variant: 'a' | 'b' | 'c', width: number, height: number): string[] {
  const key = `${variant}:${width}x${height}`
  const hit = cache.get(key)
  if (hit) return hit
  const paths = contourPaths(BACKDROPS[variant], { width, height, cols: 120, levels: 13 })
  cache.set(key, paths)
  return paths
}
