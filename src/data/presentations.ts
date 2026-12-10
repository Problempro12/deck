import type { PresentationMeta, SubjectId } from '../types'

export type SubjectDef = {
  id: SubjectId
  label: string
}

/** Fixed shelf order for the catalog queue. */
export const SUBJECTS: SubjectDef[] = [
  { id: 'history', label: 'История России' },
  { id: 'statehood', label: 'Основы российской государственности' },
  { id: 'russian', label: 'Русский язык как государственный' },
  { id: 'rhetoric', label: 'Риторика и деловой этикет' },
  { id: 'economics', label: 'Экономика' },
  { id: 'ai', label: 'Искусственный интеллект' },
  { id: 'demo', label: 'Демо' },
]

const presentations: PresentationMeta[] = [
  {
    slug: 'ai4science-education',
    title: 'AI4Science и AI4Education',
    date: '2026-12-11',
    subjectId: 'ai',
    aspect: '16:9',
    theme: 'light-gorny',
    description:
      'Лекция · Савельев Д. С. · студенческое общество исследования искусственного интеллекта · 70–75 минут',
  },
  {
    slug: 'tehnologiya-znakomstva',
    title: 'Технология знакомства',
    date: '2026-12-04',
    subjectId: 'rhetoric',
    aspect: '16:9',
    theme: 'light-gorny',
    description: 'Риторика и деловой этикет · Тимкина М. И. · НТ-26-4',
  },
  {
    slug: 'prezident-rf',
    title: 'Президент Российской Федерации и его полномочия',
    date: '2026-11-30',
    subjectId: 'statehood',
    aspect: '16:9',
    theme: 'state-seal',
    description:
      'Основы российской государственности · Кочергин А. С. · ММ-26-1 · доклад 10–12 минут',
  },
  {
    slug: 'speranskiy-arakcheev',
    title: 'Два антагониста: М. М. Сперанский и А. А. Аракчеев',
    date: '2026-11-27',
    subjectId: 'history',
    aspect: '16:9',
    theme: 'iron-pair',
    description: 'История России · Кочергин А. С. · ММ-26-1 · доклад 10–12 минут',
  },
  {
    slug: 'lichnost-aleksandra-i',
    title: 'Личность Александра I (1777–1825)',
    date: '2026-11-27',
    subjectId: 'history',
    aspect: '16:9',
    theme: 'north-frost',
    description: 'История России · Кочергин А. С. · ММ-26-1 · доклад 10–12 минут',
  },
  {
    slug: 'ekaterina-nauka-kultura',
    title: 'Наука и культура в эпоху Екатерины II',
    date: '2026-11-27',
    subjectId: 'history',
    aspect: '16:9',
    theme: 'court-gold',
    description: 'История России · Кочергин А. С. · ММ-26-1 · доклад 10–12 минут',
  },
  {
    slug: 'ekonomika-katastrof',
    title: 'Экономические последствия глобальных природно-техногенных катастроф',
    date: '2026-11-24',
    subjectId: 'economics',
    aspect: '16:9',
    theme: 'loss-ledger',
    description: 'Экономика · Тимкина М. И. · НТ-26-4',
  },
  {
    slug: 'kompyuternyy-zhargon',
    title: 'Компьютерный жаргон',
    date: '2026-11-20',
    subjectId: 'russian',
    aspect: '16:9',
    theme: 'dark-academic',
    description: 'Русский язык как государственный · Кочергин А. С. · ММ-26-1',
  },
  {
    slug: 'welcome',
    title: 'Добро пожаловать в Deck',
    date: '2026-11-19',
    subjectId: 'demo',
    aspect: '16:9',
    theme: 'dark-academic',
    description: 'Демо-презентация: полноэкран, лазер, обзор слайдов, офлайн',
  },
]

export function getSubject(id: SubjectId): SubjectDef {
  const found = SUBJECTS.find((item) => item.id === id)
  if (!found) throw new Error(`Unknown subject: ${id}`)
  return found
}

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
