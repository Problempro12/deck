import type { ReactNode } from 'react'
import { SlideShell } from '../../components/SlideShell'
import type { DeckDefinition } from '../../types'

const theme = 'dark-academic' as const

function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="font-mono text-accent shrink-0">{String(i + 1).padStart(2, '0')}</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function TwoCol({ left, right }: { left: ReactNode; right: ReactNode }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2 sm:gap-12">
      <div>{left}</div>
      <div>{right}</div>
    </div>
  )
}

function Pair({ term, gloss }: { term: string; gloss: string }) {
  return (
    <div className="border-b border-white/10 pb-3">
      <p className="font-mono text-base text-accent">{term}</p>
      <p className="mt-1 text-base opacity-80">{gloss}</p>
    </div>
  )
}

export const jargonDeck: DeckDefinition = {
  slug: 'kompyuternyy-zhargon',
  title: 'Компьютерный жаргон',
  date: '2026-11-20',
  aspect: '16:9',
  theme,
  description:
    'Русский язык как государственный · Кочергин А. С. · ММ-26-1',
  slides: [
    {
      id: 'title',
      content: (
        <SlideShell theme={theme} eyebrow="Русский язык как государственный" title="Компьютерный жаргон">
          <div className="space-y-2">
            <p>Кочергин Александр Сергеевич</p>
            <p className="font-mono text-base text-muted">группа ММ-26-1</p>
          </div>
        </SlideShell>
      ),
    },
    {
      id: 'plan',
      content: (
        <SlideShell theme={theme} title="План">
          <Bullets
            items={[
              'Что такое жаргон и чем он отличается от сленга',
              'Как компьютерный жаргон входит в русский язык',
              'Типы единиц: заимствования, кальки, гибриды',
              'Функции, риски и норма литературного языка',
              'Выводы для речи в официальной сфере',
            ]}
          />
        </SlideShell>
      ),
    },
    {
      id: 'definition',
      content: (
        <SlideShell theme={theme} title="Жаргон — что это">
          <Bullets
            items={[
              'Социальный вариант языка узкой группы (профессия, хобби, сообщество)',
              'Нужен для быстрого общения «своих» и обозначения специальных понятий',
              'Отличается от общелитературной нормы лексикой, иногда и словообразованием',
              'Компьютерный жаргон — речь IT-специалистов, геймеров, пользователей сети',
            ]}
          />
        </SlideShell>
      ),
    },
    {
      id: 'vs-slang',
      content: (
        <SlideShell theme={theme} title="Жаргон, сленг, арго">
          <TwoCol
            left={
              <div className="space-y-4">
                <Pair term="Жаргон" gloss="профессиональная / групповая лексика с устойчивой функцией" />
                <Pair term="Сленг" gloss="более свободная, часто молодёжная и эмоциональная лексика" />
              </div>
            }
            right={
              <div className="space-y-4">
                <Pair term="Арго" gloss="закрытый код, часто с установкой на тайну" />
                <Pair term="В IT" gloss="границы размыты: баг — термин, зафейлить — сленг" />
              </div>
            }
          />
        </SlideShell>
      ),
    },
    {
      id: 'why-state',
      content: (
        <SlideShell theme={theme} title="Зачем это предмету о государственном языке">
          <Bullets
            items={[
              'Русский — язык официального общения, образования, документов',
              'Цифровая среда постоянно подпитывает речь англицизмами и жаргоном',
              'Вопрос не «запретить», а уметь выбирать регистр: аудитория, цель, жанр',
              'Государственный язык требует ясности там, где жаргон создаёт барьер',
            ]}
          />
        </SlideShell>
      ),
    },
    {
      id: 'sources',
      content: (
        <SlideShell theme={theme} title="Откуда берётся компьютерный жаргон">
          <Bullets
            items={[
              'Английский как язык разработки, документации и интерфейсов',
              'Скорость инноваций: новое явление появляется раньше русского термина',
              'Онлайн-сообщества: форумы, чаты, соцсети, стримы',
              'Перенос значений: «окно», «меню», «мышь» — старые слова в новых ролях',
            ]}
          />
        </SlideShell>
      ),
    },
    {
      id: 'types',
      content: (
        <SlideShell theme={theme} title="Типы единиц">
          <TwoCol
            left={
              <div className="space-y-4">
                <Pair term="Прямые заимствования" gloss="баг, фича, коммит, деплой, фреймворк" />
                <Pair term="Кальки" gloss="облако ← cloud, железная птица реже; чаще смысловой перенос" />
              </div>
            }
            right={
              <div className="space-y-4">
                <Pair term="Гибриды" gloss="залогиниться, задеплоить, пофиксить" />
                <Pair term="Аббревиатуры" gloss="API, UI, UX, CPU — и разговорные: ПК, ОС" />
              </div>
            }
          />
        </SlideShell>
      ),
    },
    {
      id: 'examples',
      content: (
        <SlideShell theme={theme} title="Примеры: жаргон → понятный русский">
          <div className="space-y-3">
            <Pair term="баг" gloss="ошибка в программе" />
            <Pair term="деплой" gloss="развёртывание / публикация версии" />
            <Pair term="рефакторинг" gloss="перестройка кода без смены поведения" />
            <Pair term="апрув" gloss="согласование / одобрение" />
            <Pair term="хардкодить" gloss="жёстко прописывать значение в коде" />
          </div>
        </SlideShell>
      ),
    },
    {
      id: 'functions',
      content: (
        <SlideShell theme={theme} title="Зачем он нужен специалистам">
          <Bullets
            items={[
              'Точность: одно слово вместо длинного описания',
              'Скорость коммуникации в команде',
              'Профессиональная идентичность («свой круг»)',
              'Международная совместимость с документацией и инструментами',
            ]}
          />
        </SlideShell>
      ),
    },
    {
      id: 'risks',
      content: (
        <SlideShell theme={theme} title="Риски для речи и понимания">
          <Bullets
            items={[
              'Непонятность для неспециалиста и для части аудитории вуза',
              'Подмена точного термина модным словом без смысла',
              'Смешение регистров: жаргон в заявлении, отчёте, выступлении',
              'Угроза ясности государственного и делового стиля',
            ]}
          />
        </SlideShell>
      ),
    },
    {
      id: 'norm',
      content: (
        <SlideShell theme={theme} title="Норма: когда уместно">
          <TwoCol
            left={
              <>
                <p className="mb-3 font-medium text-paper">Уместно</p>
                <ul className="space-y-2 text-base">
                  <li>рабочий чат команды</li>
                  <li>техническая документация для IT</li>
                  <li>доклад среди специалистов</li>
                </ul>
              </>
            }
            right={
              <>
                <p className="mb-3 font-medium text-paper">Осторожно / лучше заменить</p>
                <ul className="space-y-2 text-base">
                  <li>официальные документы</li>
                  <li>публичное выступление «для всех»</li>
                  <li>учебные тексты без пояснения</li>
                </ul>
              </>
            }
          />
        </SlideShell>
      ),
    },
    {
      id: 'practice',
      content: (
        <SlideShell theme={theme} title="Практическое правило">
          <Bullets
            items={[
              'Сначала смысл — потом слово',
              'Если слушатель может не знать термин — дай русский эквивалент рядом',
              'В гос- и деловой речи предпочитай нейтральную литературную лексику',
              'Жаргон — инструмент, а не показатель «современности» речи',
            ]}
          />
        </SlideShell>
      ),
    },
    {
      id: 'conclusion',
      content: (
        <SlideShell theme={theme} title="Выводы">
          <Bullets
            items={[
              'Компьютерный жаргон — закономерный слой профессиональной речи',
              'Он обогащает язык, но конкурирует с ясностью и нормой',
              'Для государственного языка важен осознанный выбор регистра',
              'Грамотный носитель умеет и понимать жаргон, и говорить без него',
            ]}
          />
        </SlideShell>
      ),
    },
    {
      id: 'thanks',
      content: (
        <SlideShell theme={theme} eyebrow="ММ-26-1" title="Спасибо за внимание">
          <div className="space-y-2">
            <p>Вопросы?</p>
            <p className="font-mono text-base text-muted">Кочергин А. С. · Компьютерный жаргон</p>
          </div>
        </SlideShell>
      ),
    },
  ],
}
