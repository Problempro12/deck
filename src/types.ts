import type { ReactNode } from 'react'
import type { DeckThemeId } from './lib/themes'

export type AspectRatio = '16:9' | '4:3'

export type SubjectId =
  | 'history'
  | 'statehood'
  | 'russian'
  | 'rhetoric'
  | 'economics'
  | 'ai'
  | 'demo'

export type PresentationMeta = {
  slug: string
  title: string
  date: string
  subjectId: SubjectId
  aspect?: AspectRatio
  theme?: DeckThemeId
  description?: string
}

export type Slide = {
  id: string
  content: ReactNode
  /** Текст доклада для телефона (speaker notes) */
  notes?: string
  /** Короткий заголовок слайда в докладнике */
  noteTitle?: string
}

export type DeckDefinition = PresentationMeta & {
  slides: Slide[]
  /** Фиксированный холст в пикселях: слайды верстаются под него и масштабируются целиком */
  canvas?: { width: number; height: number }
}

export function deckHasNotes(deck: DeckDefinition): boolean {
  return deck.slides.some((slide) => Boolean(slide.notes?.trim()))
}
