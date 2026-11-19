import type { ReactNode } from 'react'

export type AspectRatio = '16:9' | '4:3'

export type PresentationMeta = {
  slug: string
  title: string
  date: string
  aspect?: AspectRatio
  description?: string
}

export type Slide = {
  id: string
  content: ReactNode
}

export type DeckDefinition = PresentationMeta & {
  slides: Slide[]
}
