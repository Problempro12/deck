import { SlideShell } from '../../components/SlideShell'
import type { DeckDefinition } from '../../types'

const theme = 'dark-academic' as const

export const welcomeDeck: DeckDefinition = {
  slug: 'welcome',
  title: 'Добро пожаловать в Deck',
  date: '2026-11-19',
  aspect: '16:9',
  theme,
  subjectId: 'demo',
  description: 'Демо-презентация: полноэкран, лазер, обзор слайдов, офлайн',
  slides: [
    {
      id: 'title',
      content: (
        <SlideShell theme={theme} eyebrow="deck.kpit.pw" title="Презентации для вузовского проектора">
          <p>Открой очередь, выбери презентацию, выйди в полный экран — и показывай.</p>
        </SlideShell>
      ),
    },
    {
      id: 'controls',
      content: (
        <SlideShell theme={theme} title="Управление со сцены">
          <ul className="space-y-3">
            <li>Стрелки или пробел — следующий слайд</li>
            <li>F — полный экран · O — обзор · L — лазер</li>
            <li>Зажми мышь на слайде — указка</li>
          </ul>
        </SlideShell>
      ),
    },
    {
      id: 'format',
      content: (
        <SlideShell theme={theme} title="Сцена 16:9">
          <p>
            Кадр держит формат проектора. Тема презентации задаёт свет: dark academic, light seminar или
            code demo.
          </p>
        </SlideShell>
      ),
    },
    {
      id: 'next',
      content: (
        <SlideShell theme={theme} title="Ссылка на слайд">
          <p>
            Открой любой кадр напрямую: <code className="text-accent">/p/welcome?s=2</code>. После
            первого визита сайт работает и офлайн.
          </p>
        </SlideShell>
      ),
    },
  ],
}
