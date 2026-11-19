import type { ReactNode } from 'react'
import type { DeckDefinition } from '../../types'

function SlideShell({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string
  title: string
  children?: ReactNode
}) {
  return (
    <div className="flex h-full flex-col justify-between bg-[#14161c] px-14 py-12 text-white">
      <div>
        {eyebrow ? (
          <p className="mb-4 text-sm font-medium tracking-[0.18em] text-[#f0d5c4] uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="font-display max-w-4xl text-5xl leading-tight font-medium tracking-tight sm:text-6xl">
          {title}
        </h1>
      </div>
      {children ? <div className="max-w-3xl text-xl leading-relaxed text-white/75">{children}</div> : null}
    </div>
  )
}

export const welcomeDeck: DeckDefinition = {
  slug: 'welcome',
  title: 'Добро пожаловать в Deck',
  date: '2026-11-19',
  aspect: '16:9',
  description: 'Демо-колода: полноэкран, навигация, формат 16:9',
  slides: [
    {
      id: 'title',
      content: (
        <SlideShell eyebrow="deck.kpit.pw" title="Презентации для вуза без PowerPoint">
          <p>Открой каталог, выбери колоду, нажми «Полный экран» — и показывай.</p>
        </SlideShell>
      ),
    },
    {
      id: 'controls',
      content: (
        <SlideShell title="Управление">
          <ul className="space-y-3">
            <li>← / → или пробел — листать слайды</li>
            <li>F — полный экран</li>
            <li>Esc — выйти из полного экрана</li>
          </ul>
        </SlideShell>
      ),
    },
    {
      id: 'format',
      content: (
        <SlideShell title="Формат 16:9">
          <p>
            Сцена держит классическое соотношение сторон проектора. На других экранах — аккуратный
            letterbox, без обрезки.
          </p>
        </SlideShell>
      ),
    },
    {
      id: 'next',
      content: (
        <SlideShell title="Дальше">
          <p>
            Новые презентации я добавляю сюда кодом. Ты просто заходишь на deck.kpit.pw и
            выбираешь нужную.
          </p>
        </SlideShell>
      ),
    },
  ],
}
