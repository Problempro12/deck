import type { ReactNode } from 'react'
import type { DeckThemeId } from './lib/themes'

export type AspectRatio = '16:9' | '4:3'

export type PresentationMeta = {
  slug: string
  title: string
  date: string
  aspect?: AspectRatio
  theme?: DeckThemeId
  description?: string
}

export type Slide = {
  id: string
  content: ReactNode
}

export type DeckDefinition = PresentationMeta & {
  slides: Slide[]
}
