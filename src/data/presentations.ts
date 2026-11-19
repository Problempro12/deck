import type { PresentationMeta } from '../types'

const presentations: PresentationMeta[] = [
  {
    slug: 'welcome',
    title: 'Добро пожаловать в Deck',
    date: '2026-11-19',
    aspect: '16:9',
    theme: 'dark-academic',
    description: 'Демо-колода: полноэкран, лазер, обзор слайдов, офлайн',
  },
]

export function listPresentations(): PresentationMeta[] {
  return [...presentations].sort((a, b) => b.date.localeCompare(a.date))
}

export function getPresentationMeta(slug: string): PresentationMeta | undefined {
  return presentations.find((item) => item.slug === slug)
}

export function formatPresentationDate(isoDate: string): string {
  const date = new Date(`${isoDate}T12:00:00`)
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}
