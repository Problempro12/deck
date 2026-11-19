import { SlideShell } from '../../components/SlideShell'
import type { DeckDefinition } from '../../types'

const theme = 'dark-academic' as const

export const welcomeDeck: DeckDefinition = {
  slug: 'welcome',
  title: 'Добро пожаловать в Deck',
  date: '2026-11-19',
  aspect: '16:9',
  theme,
  description: 'Демо-колода: полноэкран, лазер, обзор слайдов, офлайн',
  slides: [
    {
      id: 'title',
      content: (
        <SlideShell theme={theme} eyebrow="deck.kpit.pw" title="Презентации для вуза без PowerPoint">
          <p>Открой каталог, выбери колоду, нажми «Полный экран» — и показывай.</p>
        </SlideShell>
      ),
    },
    {
      id: 'controls',
      content: (
        <SlideShell theme={theme} title="Управление">
          <ul className="space-y-3">
            <li>← / → или пробел — листать слайды</li>
            <li>F — полный экран · O — обзор · L — лазер</li>
            <li>Зажми мышь на слайде — указка</li>
            <li>Esc — закрыть обзор / выйти из полного экрана</li>
          </ul>
        </SlideShell>
      ),
    },
    {
      id: 'format',
      content: (
        <SlideShell theme={theme} title="Формат 16:9 и темы">
          <p>
            Сцена держит проекторный формат. У каждой колоды может быть тема: dark academic, light
            seminar или code demo.
          </p>
        </SlideShell>
      ),
    },
    {
      id: 'next',
      content: (
        <SlideShell theme={theme} title="Дальше">
          <p>
            Ссылка на слайд: <code className="text-accent-soft">/p/welcome?s=2</code>. Сайт можно
            открыть офлайн после первого визита.
          </p>
        </SlideShell>
      ),
    },
  ],
}
