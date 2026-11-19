import type { AspectRatio } from '../types'

export function aspectRatioValue(aspect: AspectRatio = '16:9'): string {
  return aspect === '4:3' ? '4 / 3' : '16 / 9'
}
