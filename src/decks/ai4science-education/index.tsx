import type { DeckDefinition } from '../../types'
import { CANVAS } from './kit'
import { gornySlides } from './slides/gorny'
import { scienceSlides } from './slides/science'
import { startSlides } from './slides/start'
import { studySlides } from './slides/study'
import { GornyTitleSlide } from './title'

export const ai4Deck: DeckDefinition = {
  slug: 'ai4science-education',
  title: 'AI4Science и AI4Education',
  date: '2026-12-11',
  aspect: '16:9',
  theme: 'borehole',
  subjectId: 'ai',
  canvas: { width: CANVAS.width, height: CANVAS.height },
  description:
    'Лекция · Савельев Д. С. · студенческое общество исследования искусственного интеллекта · 70–75 минут',
  slides: [
    { id: 'title', content: <GornyTitleSlide /> },
    ...startSlides,
    ...scienceSlides,
    ...studySlides,
    ...gornySlides,
  ],
}
