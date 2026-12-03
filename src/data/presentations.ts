import type { PresentationMeta } from '../types'

const presentations: PresentationMeta[] = [
  {
    slug: 'tehnologiya-znakomstva',
    title: 'Технология знакомства',
    date: '2026-12-04',
    aspect: '16:9',
    theme: 'light-gorny',
    description: 'Риторика и деловой этикет · Тимкина М. И. · НТ-26-4',
  },
  {
    slug: 'prezident-rf',
    title: 'Президент Российской Федерации и его полномочия',
    date: '2026-11-30',
    aspect: '16:9',
    theme: 'state-seal',
    description: 'Основы российской государственности · Кочергин А. С. · ММ-26-1 · доклад 10–12 минут',
  },
  {
    slug: 'speranskiy-arakcheev',
    title: 'Два антагониста: М. М. Сперанский и А. А. Аракчеев',
    date: '2026-11-27',
    aspect: '16:9',
    theme: 'iron-pair',
    description: 'Кочергин А. С. · ММ-26-1 · доклад 10–12 минут',
  },
  {
    slug: 'lichnost-aleksandra-i',
    title: 'Личность Александра I (1777–1825)',
    date: '2026-11-27',
    aspect: '16:9',
    theme: 'north-frost',
    description: 'Кочергин А. С. · ММ-26-1 · доклад 10–12 минут',
  },
  {
    slug: 'ekaterina-nauka-kultura',
    title: 'Наука и культура в эпоху Екатерины II',
    date: '2026-11-27',
    aspect: '16:9',
    theme: 'court-gold',
    description: 'Кочергин А. С. · ММ-26-1 · доклад 10–12 минут',
  },
  {
    slug: 'ekonomika-katastrof',
    title: 'Экономические последствия глобальных природно-техногенных катастроф',
    date: '2026-11-24',
    aspect: '16:9',
    theme: 'loss-ledger',
    description: 'Тимкина М. И. · НТ-26-4',
  },
  {
    slug: 'kompyuternyy-zhargon',
    title: 'Компьютерный жаргон',
    date: '2026-11-20',
    aspect: '16:9',
    theme: 'dark-academic',
    description: 'Русский язык как государственный · Кочергин А. С. · ММ-26-1',
  },
  {
    slug: 'welcome',
    title: 'Добро пожаловать в Deck',
    date: '2026-11-19',
    aspect: '16:9',
    theme: 'dark-academic',
    description: 'Демо-презентация: полноэкран, лазер, обзор слайдов, офлайн',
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
