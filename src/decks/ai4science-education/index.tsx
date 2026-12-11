import type { ReactNode } from 'react'
import type { DeckDefinition } from '../../types'

/** Design tokens — academic lecture, studio grid (Ochi / Bright Carbon / Ethos3) */
const ink = '#104862'
const inkDeep = '#0b3344'
const paper = '#eef3f7'
const mute = '#3f5563'
const gold = '#c4a35a'
const line = 'rgb(16 72 98 / 0.14)'
const shadow = '0 18px 40px -28px rgb(16 72 98 / 0.35)'

function Crest({ className = '' }: { className?: string }) {
  return (
    <img
      src="/gorny/logo.png"
      alt=""
      className={`pointer-events-none absolute z-20 h-12 w-auto object-contain sm:h-[3.25rem] ${className}`}
    />
  )
}

function GornyTitleSlide() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-white text-[#102536]">
      <div className="flex flex-col items-center px-10 pt-4 text-center">
        <img src="/gorny/logo.png" alt="Герб Горного университета" className="h-24 w-auto object-contain" />
        <p className="mt-1.5 text-lg font-medium tracking-wide text-[#104862]">
          Первое высшее техническое учебное заведение России
        </p>
        <p className="mt-0.5 text-2xl font-bold tracking-tight text-[#104862]">
          Санкт-Петербургский горный университет императрицы Екатерины II
        </p>
      </div>

      <div className="grid h-[34%] w-full grid-cols-[24.5%_1fr] overflow-hidden border-y-2 border-[#104862]/20">
        <div className="flex flex-col justify-center bg-[#104862] px-7 text-white">
          <p className="font-mono text-xs tracking-[0.18em] text-[#d8b26a] uppercase">Лекция</p>
          <p className="mt-2 text-lg leading-snug font-medium text-white/90">
            Студенческое общество исследования искусственного интеллекта
          </p>
        </div>
        <div className="grid grid-cols-5 gap-0.5 bg-white">
          <img src="/prezident-rf/gorny/image3.png" alt="" className="h-full w-full object-cover" />
          <img src="/prezident-rf/gorny/image1.jpeg" alt="" className="h-full w-full object-cover" />
          <img src="/prezident-rf/gorny/image2.png" alt="" className="h-full w-full object-cover" />
          <img src="/prezident-rf/gorny/image3.jpeg" alt="" className="h-full w-full object-cover" />
          <img src="/prezident-rf/gorny/image2.jpeg" alt="" className="h-full w-full object-cover" />
        </div>
      </div>

      <div className="flex flex-col justify-between px-12 pb-5">
        <div className="border-l-4 border-[#104862] pl-6">
          <h1 className="text-4xl leading-tight font-bold tracking-tight text-[#104862] sm:text-[2.55rem]">
            AI4Science и AI4Education
          </h1>
          <p className="mt-2 max-w-4xl text-xl font-medium text-[#2c4457]">
            Специализированные модели, лаборатории, педдизайн и обратная связь
          </p>
          <p className="mt-3 text-xl font-medium text-[#2c4457]">Лектор: Савельев Дмитрий Сергеевич</p>
          <p className="mt-1 text-lg text-[#3d5363]">
            Научный руководитель студенческого общества исследования искусственного интеллекта
          </p>
        </div>
        <p className="mt-4 text-center text-lg font-medium text-[#104862]">г. Санкт-Петербург, 2026</p>
      </div>
    </div>
  )
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden px-12 py-8 pr-26 text-[#102536] sm:px-14 sm:py-9 sm:pr-28" style={{ background: paper }}>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[6px]" style={{ background: ink }} />
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 100% 0%, rgb(16 72 98 / 0.06), transparent 55%)',
        }}
      />
      <Crest className="top-5 right-5 sm:top-6 sm:right-6" />
      <div className="relative z-10 flex min-h-0 flex-1 flex-col">{children}</div>
    </div>
  )
}

function SectionInk({ kicker, title, text }: { kicker: string; title: string; text: string }) {
  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden px-14 py-12 text-white" style={{ background: inkDeep }}>
      <div
        className="pointer-events-none absolute -right-20 -bottom-24 h-80 w-80 rounded-full opacity-30"
        style={{ background: 'radial-gradient(circle, rgb(196 163 90 / 0.45), transparent 70%)' }}
      />
      <Crest className="top-6 right-6 brightness-0 invert opacity-85" />
      <p className="font-mono text-base tracking-[0.16em] uppercase text-[#d8b26a]">{kicker}</p>
      <div>
        <h1 className="font-display max-w-[18ch] text-5xl leading-[1.08] font-semibold tracking-tight sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-[36ch] text-2xl leading-snug text-white/75">{text}</p>
      </div>
      <div className="h-1 w-24 rounded-full" style={{ background: gold }} />
    </div>
  )
}

function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-[0.95rem] tracking-[0.12em] uppercase" style={{ color: ink }}>
      {children}
    </p>
  )
}

function H({ children }: { children: ReactNode }) {
  return (
    <h1 className="font-display mt-2 max-w-[22ch] text-[2.65rem] leading-[1.1] font-semibold tracking-tight text-[#102536]">
      {children}
    </h1>
  )
}

function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="mt-3 max-w-[46ch] text-xl leading-snug" style={{ color: mute }}>
      {children}
    </p>
  )
}

function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border bg-white px-5 py-4 ${className}`}
      style={{ borderColor: line, boxShadow: shadow }}
    >
      {children}
    </div>
  )
}

function Shot({
  src,
  alt,
  className = '',
  caption,
}: {
  src: string
  alt: string
  className?: string
  caption?: string
}) {
  return (
    <figure
      className={`relative overflow-hidden rounded-2xl border ${className}`}
      style={{ borderColor: line, boxShadow: shadow, background: '#d5e0e8' }}
    >
      <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#104862]/25 via-transparent to-transparent" />
      {caption ? (
        <figcaption className="absolute right-3 bottom-3 rounded-full bg-white/92 px-3 py-1 font-mono text-[11px] tracking-wide text-[#104862]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

function Concept({ term, def }: { term: string; def: string }) {
  return (
    <Panel className="flex min-h-0 flex-col justify-between">
      <p className="font-mono text-sm tracking-wide" style={{ color: ink }}>
        {term}
      </p>
      <p className="mt-3 text-xl leading-snug font-medium text-[#1a2f3c]">{def}</p>
    </Panel>
  )
}

function RowList({
  items,
}: {
  items: { n?: string; title: string; text: string }[]
}) {
  return (
    <ol className="mt-5 flex min-h-0 flex-1 flex-col gap-2.5">
      {items.map((item, i) => (
        <li
          key={item.title}
          className="grid min-h-0 flex-1 grid-cols-[3rem_13.5rem_1fr] items-center gap-4 rounded-2xl border bg-white px-5"
          style={{ borderColor: line, boxShadow: shadow }}
        >
          <span className="font-mono text-lg" style={{ color: ink }}>
            {item.n ?? String(i + 1).padStart(2, '0')}
          </span>
          <span className="font-display text-2xl leading-tight font-semibold">{item.title}</span>
          <span className="text-xl leading-snug" style={{ color: mute }}>
            {item.text}
          </span>
        </li>
      ))}
    </ol>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 flex min-h-0 flex-1 flex-col gap-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="flex min-h-0 flex-1 items-center rounded-2xl border bg-white px-5 text-xl leading-snug"
          style={{ borderColor: line, boxShadow: shadow, color: mute }}
        >
          <span className="mr-4 inline-block h-2 w-2 shrink-0 rounded-full" style={{ background: gold }} />
          {item}
        </li>
      ))}
    </ul>
  )
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <Panel className="flex min-h-0 flex-1 flex-col justify-between">
      <p className="font-display text-5xl leading-none font-semibold" style={{ color: ink }}>
        {value}
      </p>
      <p className="mt-4 text-xl leading-snug" style={{ color: mute }}>
        {label}
      </p>
    </Panel>
  )
}

export const ai4Deck: DeckDefinition = {
  slug: 'ai4science-education',
  title: 'AI4Science и AI4Education',
  date: '2026-12-11',
  aspect: '16:9',
  theme: 'light-gorny',
  subjectId: 'ai',
  description:
    'Лекция · Савельев Д. С. · студенческое общество исследования искусственного интеллекта · 70–75 минут',
  slides: [
    { id: 'title', content: <GornyTitleSlide /> },

    {
      id: 'agenda',
      content: (
        <Shell>
          <Kicker>01 · 70–75 минут</Kicker>
          <H>Что разберём сегодня</H>
          <Lead>Лекция про рабочие контуры: модели, лаборатории, учёба и пилоты в Горном.</Lead>
          <RowList
            items={[
              { title: 'Контекст', text: 'Почему обычный чат не тянет науку и университет.' },
              { title: 'AI4Science', text: 'AlphaFold, GNoME, A-Lab, SAMPLE — понятия и цифры.' },
              { title: 'AI4Education', text: 'Педдизайн, обратная связь, честность, роль преподавателя.' },
              { title: 'Практика', text: 'Три пилота, метрики, четыре недели запуска.' },
            ]}
          />
        </Shell>
      ),
    },

    {
      id: 'problem',
      content: (
        <Shell>
          <div className="grid h-full min-h-0 grid-cols-[1.08fr_0.92fr] gap-7">
            <div className="flex min-h-0 flex-col">
              <Kicker>02 · проблема</Kicker>
              <H>Обычный чат для науки и учёбы слаб</H>
              <Bullets
                items={[
                  'Путает формулы, единицы измерения и ссылки',
                  'Звучит уверенно — даже когда выдумывает факты',
                  'Не оставляет версии данных и протокола проверки',
                  'В вузе ставки выше: оценка, публикация, безопасность опыта',
                ]}
              />
            </div>
            <Shot src="/ai4/web/data.jpg" alt="Данные на экране" className="h-full min-h-0" caption="данные ≠ вывод" />
          </div>
        </Shell>
      ),
    },

    {
      id: 'concepts-map',
      content: (
        <Shell>
          <Kicker>03 · основные понятия</Kicker>
          <H>Словарь лекции — держим на виду</H>
          <div className="mt-5 grid min-h-0 flex-1 grid-cols-3 gap-3">
            <Concept term="AI4Science" def="ИИ внутри научного метода: модель + проверка опытом." />
            <Concept term="Спец. БФМ" def="Модель под домен: структуры, спектры, статьи, симуляции." />
            <Concept term="Пайплайн" def="Цепочка с версиями: данные → вывод → валидация → артефакт." />
            <Concept term="Гипотеза" def="Утверждение, которое можно опровергнуть контролем." />
            <Concept term="AI4Education" def="ИИ в проектировании курса, сопровождении и фидбеке." />
            <Concept term="Педдизайн" def="Сначала исходы и доказательства, потом задания." />
          </div>
        </Shell>
      ),
    },

    {
      id: 'two-fields',
      content: (
        <Shell>
          <Kicker>04 · два контура</Kicker>
          <H>Одна инфраструктура — разные цели</H>
          <div className="mt-5 grid min-h-0 flex-1 grid-cols-2 gap-5">
            <Panel className="flex flex-col justify-between">
              <div>
                <p className="font-mono text-sm" style={{ color: ink }}>
                  AI4Science
                </p>
                <p className="font-display mt-3 text-4xl font-semibold">Наука</p>
                <p className="mt-4 text-xl leading-snug" style={{ color: mute }}>
                  Цель — воспроизводимый факт или свойство. Модель предлагает, эксперимент решает.
                </p>
              </div>
              <p className="mt-8 font-mono text-sm" style={{ color: gold }}>
                критерий — проверка
              </p>
            </Panel>
            <Panel className="flex flex-col justify-between">
              <div>
                <p className="font-mono text-sm" style={{ color: ink }}>
                  AI4Education
                </p>
                <p className="font-display mt-3 text-4xl font-semibold">Образование</p>
                <p className="mt-4 text-xl leading-snug" style={{ color: mute }}>
                  Цель — компетенция студента. Модель черновит, преподаватель утверждает и оценивает.
                </p>
              </div>
              <p className="mt-8 font-mono text-sm" style={{ color: gold }}>
                критерий — учебный результат
              </p>
            </Panel>
          </div>
        </Shell>
      ),
    },

    {
      id: 'part1',
      content: (
        <SectionInk
          kicker="Часть I"
          title="AI4Science"
          text="Специализированные модели, пайплайны, гипотезы и интеллектуальные лаборатории."
        />
      ),
    },

    {
      id: 'foundation',
      content: (
        <Shell>
          <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] gap-7">
            <div className="flex min-h-0 flex-col">
              <Kicker>05 · специализированные БФМ</Kicker>
              <H>Не общий чат — модель под научный домен</H>
              <Bullets
                items={[
                  'Обучены на статьях, структурах, спектрах, симуляциях',
                  'Понимают форматы дисциплины: единицы, протоколы, ограничения',
                  'Дают черновик гипотез и обзора литературы',
                  'Оценивают на предметных бенчмарках, не на бытовых тестах',
                ]}
              />
            </div>
            <Shot src="/ai4/ai4-foundation.jpg" alt="Научная модель" className="h-full min-h-0" caption="foundation model" />
          </div>
        </Shell>
      ),
    },

    {
      id: 'cases-models',
      content: (
        <Shell>
          <Kicker>06 · кейсы моделей</Kicker>
          <H>Что уже сработало</H>
          <div className="mt-5 grid min-h-0 flex-1 grid-cols-2 gap-3">
            <Panel>
              <p className="font-mono text-sm" style={{ color: ink }}>
                AlphaFold / AF3
              </p>
              <p className="mt-2 font-display text-2xl font-semibold">Структуры белков и комплексов</p>
              <p className="mt-3 text-lg leading-snug" style={{ color: mute }}>
                Считает 3D за минуты вместо лет. Спорные случаи всё равно проверяют в лаборатории.
              </p>
            </Panel>
            <Panel>
              <p className="font-mono text-sm" style={{ color: ink }}>
                GNoME
              </p>
              <p className="mt-2 font-display text-2xl font-semibold">Кристаллические кандидаты</p>
              <p className="mt-3 text-lg leading-snug" style={{ color: mute }}>
                Сотни тысяч структур «на бумаге». Материал начинается только после синтеза.
              </p>
            </Panel>
            <Panel>
              <p className="font-mono text-sm" style={{ color: ink }}>
                Научные LLM
              </p>
              <p className="mt-2 font-display text-2xl font-semibold">Литература и протоколы</p>
              <p className="mt-3 text-lg leading-snug" style={{ color: mute }}>
                Поиск и извлечение рецептов. Цитаты и числа требуют ручной верификации.
              </p>
            </Panel>
            <Panel>
              <p className="font-mono text-sm" style={{ color: ink }}>
                Доменные модели
              </p>
              <p className="mt-2 font-display text-2xl font-semibold">Молекулы, климат, геоданные</p>
              <p className="mt-3 text-lg leading-snug" style={{ color: mute }}>
                Выигрывают у общего чата на форматах конкретной дисциплины.
              </p>
            </Panel>
          </div>
        </Shell>
      ),
    },

    {
      id: 'gap',
      content: (
        <Shell>
          <div className="grid h-full min-h-0 grid-cols-[0.9fr_1.1fr] gap-7">
            <Shot src="/ai4/web/microscope.jpg" alt="Лаборатория" className="h-full min-h-0" />
            <div className="flex min-h-0 flex-col">
              <Kicker>07 · главный разрыв</Kicker>
              <H>Считать кандидатов быстрее, чем проверять</H>
              <Bullets
                items={[
                  'Модель выдаёт тысячи вариантов за ночь',
                  'Лаборатория успевает десятки опытов за недели',
                  'AI4Science полезен, когда закрывает именно этот разрыв',
                  'Без эксперимента список кандидатов — ещё не знание',
                ]}
              />
            </div>
          </div>
        </Shell>
      ),
    },

    {
      id: 'pipeline',
      content: (
        <Shell>
          <Kicker>08 · научный пайплайн</Kicker>
          <H>От статьи к опыту — по шагам</H>
          <RowList
            items={[
              { n: '01', title: 'Корпус', text: 'Статьи и патенты → извлечение рецептур (NLP).' },
              { n: '02', title: 'Скрининг', text: 'Модель свойств отсеивает слабые кандидаты.' },
              { n: '03', title: 'План', text: 'Активное обучение выбирает следующий синтез.' },
              { n: '04', title: 'Исполнение', text: 'Робот или лаборант: навески, спектр, лог.' },
              { n: '05', title: 'Решение', text: 'Человек подтверждает фазу; неудача тоже в датасет.' },
            ]}
          />
        </Shell>
      ),
    },

    {
      id: 'hypothesis',
      content: (
        <Shell>
          <div className="grid h-full min-h-0 grid-cols-[1.1fr_0.9fr] gap-7">
            <div className="flex min-h-0 flex-col">
              <Kicker>09 · гипотезы</Kicker>
              <H>Генерация и доказательство — разные роли</H>
              <div className="mt-5 grid min-h-0 flex-1 grid-cols-2 gap-3">
                <Panel className="flex flex-col">
                  <p className="font-display text-2xl font-semibold">Модель</p>
                  <ul className="mt-4 space-y-3 text-lg leading-snug" style={{ color: mute }}>
                    <li>Варианты гипотез</li>
                    <li>Предсказание величины</li>
                    <li>Дешёвые проверки</li>
                    <li>Черновик протокола</li>
                  </ul>
                </Panel>
                <Panel className="flex flex-col">
                  <p className="font-display text-2xl font-semibold">Человек</p>
                  <ul className="mt-4 space-y-3 text-lg leading-snug" style={{ color: mute }}>
                    <li>Фальсифицируемая формулировка</li>
                    <li>Контроль и слепой тест</li>
                    <li>Отказ от «красивой» ошибки</li>
                    <li>Подпись своим именем</li>
                  </ul>
                </Panel>
              </div>
            </div>
            <Shot src="/ai4/ai4-hypothesis.jpg" alt="Проверка гипотез" className="h-full min-h-0" />
          </div>
        </Shell>
      ),
    },

    {
      id: 'labs',
      content: (
        <Shell>
          <Kicker>10 · интеллектуальные лаборатории</Kicker>
          <H>Платформы и цифры</H>
          <div className="mt-5 grid min-h-0 flex-1 grid-cols-2 gap-3">
            <Panel>
              <p className="font-mono text-sm" style={{ color: ink }}>
                A-Lab · Nature 2023
              </p>
              <p className="mt-2 font-display text-3xl font-semibold">
                36 из 57 <span className="text-2xl font-medium" style={{ color: mute }}>за 17 дней</span>
              </p>
              <p className="mt-3 text-lg leading-snug" style={{ color: mute }}>
                Автономный синтез неорганики. Потом спорили о точности авто-идентификации фаз.
              </p>
            </Panel>
            <Panel>
              <p className="font-mono text-sm" style={{ color: ink }}>
                SAMPLE · 2024
              </p>
              <p className="mt-2 font-display text-3xl font-semibold">
                +12 °C <span className="text-2xl font-medium" style={{ color: mute }}>и выше</span>
              </p>
              <p className="mt-3 text-lg leading-snug" style={{ color: mute }}>
                Self-driving инженерия белков. Агенты обошли &lt;2% пространства последовательностей.
              </p>
            </Panel>
            <Panel>
              <p className="font-mono text-sm" style={{ color: ink }}>
                Coscientist
              </p>
              <p className="mt-2 font-display text-2xl font-semibold">План → робот → измерение</p>
              <p className="mt-3 text-lg leading-snug" style={{ color: mute }}>
                LLM-агент стыкуется с оборудованием и оптимизирует реакцию.
              </p>
            </Panel>
            <Panel>
              <p className="font-mono text-sm" style={{ color: ink }}>
                Virtual Lab
              </p>
              <p className="mt-2 font-display text-2xl font-semibold">Команда агентов + AlphaFold</p>
              <p className="mt-3 text-lg leading-snug" style={{ color: mute }}>
                Пример: 92 кандидата нанотел; часть проверена экспериментально.
              </p>
            </Panel>
          </div>
        </Shell>
      ),
    },

    {
      id: 'lab-photo',
      content: (
        <Shell>
          <div className="grid h-full min-h-0 grid-cols-[0.95fr_1.05fr] gap-7">
            <Shot src="/ai4/web/robot.jpg" alt="Робот в лаборатории" className="h-full min-h-0" caption="автономия ≠ истина" />
            <div className="flex min-h-0 flex-col">
              <Kicker>11 · осторожность</Kicker>
              <H>Робот ускоряет цикл. Истину подписывает человек</H>
              <Bullets
                items={[
                  'Ошибка датчика отравляет обучение агента',
                  '«Красивый» спектр не значит верную фазу',
                  'Цель опыта и границы безопасности задаём мы',
                  'Критика A-Lab: автомат иногда путал идентификацию',
                ]}
              />
            </div>
          </div>
        </Shell>
      ),
    },

    {
      id: 'science-check',
      content: (
        <Shell>
          <Kicker>12 · чек-лист AI4Science</Kicker>
          <H>Перед тем как верить выводу</H>
          <RowList
            items={[
              { title: 'Данные', text: 'Источник, утечка теста в обучение, единицы, пропуски.' },
              { title: 'База', text: 'Бьёт ли модель простое правило на том же наборе?' },
              { title: 'Внешняя проверка', text: 'Повторит ли результат другая лаборатория?' },
              { title: 'Отказ', text: 'Умеет ли система сказать «не знаю»?' },
              { title: 'Артефакты', text: 'Код, seed, версии, сырые измерения — можно повторить.' },
            ]}
          />
        </Shell>
      ),
    },

    {
      id: 'bridge',
      content: (
        <Shell>
          <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] gap-7">
            <div className="flex min-h-0 flex-col">
              <Kicker>13 · мост</Kicker>
              <H>В учёбе та же логика — другая цель</H>
              <RowList
                items={[
                  { title: 'Наука', text: 'Факт, который можно повторить.' },
                  { title: 'Учёба', text: 'Навык, который студент защитит.' },
                  { title: 'Общее', text: 'Черновик модели ≠ финальный вердикт.' },
                  { title: 'Риск', text: 'В аудитории ошибка часто скрытая, не как в лаборатории.' },
                ]}
              />
            </div>
            <Shot src="/ai4/web/classroom.jpg" alt="Аудитория" className="h-full min-h-0" />
          </div>
        </Shell>
      ),
    },

    {
      id: 'part2',
      content: (
        <SectionInk
          kicker="Часть II"
          title="AI4Education"
          text="Педагогический дизайн, учебный процесс, обратная связь и академическая честность."
        />
      ),
    },

    {
      id: 'edu-where',
      content: (
        <Shell>
          <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] gap-7">
            <div className="flex min-h-0 flex-col">
              <Kicker>14 · где экономит часы</Kicker>
              <H>Черновики и первый разбор — да. Оценку — нет</H>
              <Bullets
                items={[
                  'Черновик РПД и фонда оценочных средств',
                  'Варианты задач одной сложности',
                  'Первичный разбор письменных работ по рубрике',
                  'Сводка по потоку: какие темы «просели»',
                ]}
              />
            </div>
            <Shot src="/ai4/ai4-peddesign.jpg" alt="Педдизайн" className="h-full min-h-0" />
          </div>
        </Shell>
      ),
    },

    {
      id: 'ped-example',
      content: (
        <Shell>
          <Kicker>15 · пример модуля</Kicker>
          <H>«Анализ данных эксперимента»</H>
          <Lead>Понятия на слайде — как собрать модуль с ИИ без потери смысла.</Lead>
          <RowList
            items={[
              { n: '01', title: 'Исход', text: 'Студент объясняет выбор метода обработки.' },
              { n: '02', title: 'Доказательство', text: 'Ноутбук + отчёт + короткая защита.' },
              { n: '03', title: 'Роль ИИ', text: 'Черновик заданий и ловли типовых ошибок кода.' },
              { n: '04', title: 'Без ИИ', text: 'Устный ответ «почему именно этот метод».' },
              { n: '05', title: 'Метрика', text: 'Время проверки ↓, полнота рубрики ↑.' },
            ]}
          />
        </Shell>
      ),
    },

    {
      id: 'feedback',
      content: (
        <Shell>
          <div className="grid h-full min-h-0 grid-cols-[0.9fr_1.1fr] gap-7">
            <Shot src="/ai4/ai4-feedback.jpg" alt="Обратная связь" className="h-full min-h-0" />
            <div className="flex min-h-0 flex-col">
              <Kicker>16 · обратная связь</Kicker>
              <H>Критерий → наблюдение → что исправить</H>
              <Bullets
                items={[
                  'Не общее «хорошо», а привязка к рубрике',
                  'Пример: «нет единиц расхода — добавьте м³/ч»',
                  'Спорные случаи эскалируются преподавателю',
                  'Студент заранее знает, где ИИ разрешён',
                ]}
              />
            </div>
          </div>
        </Shell>
      ),
    },

    {
      id: 'honesty',
      content: (
        <Shell>
          <Kicker>17 · академическая честность</Kicker>
          <H>Политика курса сильнее детектора</H>
          <div className="mt-5 grid min-h-0 flex-1 grid-cols-2 gap-5">
            <Panel className="flex flex-col">
              <p className="font-display text-3xl font-semibold">Разрешить явно</p>
              <ul className="mt-5 space-y-3 text-xl leading-snug" style={{ color: mute }}>
                <li>Редактура и перевод</li>
                <li>Разбор ошибки компиляции</li>
                <li>План обзора — с указанием инструмента</li>
              </ul>
            </Panel>
            <Panel className="flex flex-col">
              <p className="font-display text-3xl font-semibold">Под контролем</p>
              <ul className="mt-5 space-y-3 text-xl leading-snug" style={{ color: mute }}>
                <li>Контрольная в аудитории</li>
                <li>Устная защита</li>
                <li>Свои данные, git, журнал работы</li>
              </ul>
            </Panel>
          </div>
        </Shell>
      ),
    },

    {
      id: 'teacher',
      content: (
        <Shell>
          <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] gap-7">
            <div className="flex min-h-0 flex-col">
              <Kicker>18 · роль преподавателя</Kicker>
              <H>Куда уходит сэкономленное время</H>
              <RowList
                items={[
                  { title: 'Снимаем', text: 'Однотипные варианты, первичный скрининг структуры.' },
                  { title: 'Оставляем', text: 'Цели модуля, сложные кейсы, этика, спорные оценки.' },
                  { title: 'Добавляем', text: 'Аудит ИИ: какие ошибки модель пропускает системно.' },
                  { title: 'Риск', text: 'Финальная оценка модели убивает доверие.' },
                ]}
              />
            </div>
            <Shot src="/ai4/web/team.jpg" alt="Команда" className="h-full min-h-0" />
          </div>
        </Shell>
      ),
    },

    {
      id: 'gorny',
      content: (
        <Shell>
          <Kicker>19 · пилоты для Горного</Kicker>
          <H>Три сценария на семестр</H>
          <div className="mt-5 grid min-h-0 flex-1 grid-cols-[1.15fr_0.85fr] gap-5">
            <div className="flex min-h-0 flex-col gap-3">
              <Panel className="flex-1">
                <p className="font-mono text-sm" style={{ color: ink }}>
                  01 · НИРС
                </p>
                <p className="mt-2 text-xl font-medium">
                  ИИ помогает со списком статей — ссылки студент проверяет сам.
                </p>
              </Panel>
              <Panel className="flex-1">
                <p className="font-mono text-sm" style={{ color: ink }}>
                  02 · Лабораторный практикум
                </p>
                <p className="mt-2 text-xl font-medium">
                  ИИ пишет черновик инструкции — утверждает преподаватель.
                </p>
              </Panel>
              <Panel className="flex-1">
                <p className="font-mono text-sm" style={{ color: ink }}>
                  03 · Письменные работы
                </p>
                <p className="mt-2 text-xl font-medium">
                  Авторазбор по рубрике — оценку и допуск ставит человек.
                </p>
              </Panel>
            </div>
            <Shot src="/ai4/web/books.jpg" alt="Библиотека" className="h-full min-h-0" />
          </div>
        </Shell>
      ),
    },

    {
      id: 'runbook',
      content: (
        <Shell>
          <Kicker>20 · запуск за 4 недели</Kicker>
          <H>Короткий runbook</H>
          <div className="mt-5 grid min-h-0 flex-1 grid-cols-4 gap-3">
            {[
              ['Нед. 1', 'Цель и запреты', 'Одна боль. Письменные правила для группы.'],
              ['Нед. 2', 'Контур', 'Рубрика, доступы, где лежат логи.'],
              ['Нед. 3', 'Прогон', '10–15 работ: автофидбек vs ручной разбор.'],
              ['Нед. 4', 'Решение', 'Оставить, править или закрыть. Отчёт кафедре.'],
            ].map(([t, h, d]) => (
              <Panel key={t} className="flex flex-col justify-between">
                <div>
                  <p className="font-mono text-sm" style={{ color: gold }}>
                    {t}
                  </p>
                  <p className="font-display mt-3 text-2xl font-semibold">{h}</p>
                </div>
                <p className="mt-6 text-lg leading-snug" style={{ color: mute }}>
                  {d}
                </p>
              </Panel>
            ))}
          </div>
        </Shell>
      ),
    },

    {
      id: 'metrics',
      content: (
        <Shell>
          <Kicker>21 · метрики пилота</Kicker>
          <H>Считаем четыре вещи — не «вайб»</H>
          <div className="mt-5 grid min-h-0 flex-1 grid-cols-2 gap-4">
            <Metric value="Часы" label="сколько ушло на проверку до и после" />
            <Metric value="Рубрика" label="доля работ с полным комплектом критериев" />
            <Metric value="Инциденты" label="споры про честность и ошибки ИИ" />
            <Metric value="Понятность" label="опрос: фидбек помогает исправить работу?" />
          </div>
        </Shell>
      ),
    },

    {
      id: 'society',
      content: (
        <Shell>
          <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] gap-7">
            <div className="flex min-h-0 flex-col">
              <Kicker>22 · студенческое общество</Kicker>
              <H>Практическая работа на год</H>
              <Bullets
                items={[
                  'Раз в месяц — разбор живого кейса (A-Lab, политика курса, сбой модели)',
                  'Один-два пилота с кафедрами и короткий отчёт',
                  'Шаблон: как указывать ИИ в студенческой работе',
                  'Чек-листы: ссылки, единицы, воспроизводимость ноутбука',
                ]}
              />
            </div>
            <Shot src="/ai4/web/circuit.jpg" alt="Схемы" className="h-full min-h-0" />
          </div>
        </Shell>
      ),
    },

    {
      id: 'risks',
      content: (
        <Shell>
          <Kicker>23 · риски</Kicker>
          <H>Пять мест, где всё ломается</H>
          <RowList
            items={[
              { title: 'Галлюцинации', text: 'Ложная структура или цитата звучит как факт.' },
              { title: 'Утечка', text: 'Работы и журналы уезжают в чужой облачный сервис.' },
              { title: 'Смещение', text: 'Модель хуже помогает отдельным группам или задачам.' },
              { title: 'Зависимость', text: 'Теряется навык формулировать и считать самому.' },
              { title: 'Вендор-лок', text: 'Смена тарифа API роняет учебный или научный контур.' },
            ]}
          />
        </Shell>
      ),
    },

    {
      id: 'takeaways',
      content: (
        <Shell>
          <Kicker>24 · выводы</Kicker>
          <H>Что унести с лекции</H>
          <Bullets
            items={[
              'AI4Science — AlphaFold/GNoME + пайплайн + лаборатория, не «умный чат»',
              'Гипотезу модели засчитывают только после эксперимента и аудита',
              'AI4Education экономит время на черновиках; стандарт ставит преподаватель',
              'Политика курса важнее любых детекторов текста',
              'В Горном — с малого: одна боль, одна группа, четыре недели, четыре метрики',
            ]}
          />
        </Shell>
      ),
    },

    {
      id: 'questions',
      content: (
        <Shell>
          <Kicker>25 · дискуссия</Kicker>
          <H>Три вопроса в зал</H>
          <div className="mt-5 grid min-h-0 flex-1 grid-cols-3 gap-4">
            {[
              ['Наука', 'Какой результат лаборатории нельзя брать от модели без повторного опыта?'],
              ['Учёба', 'Какое задание на курсе сейчас легче всего сдать через ChatGPT?'],
              ['Управление', 'Какую одну цифру примете за успех пилота за семестр?'],
            ].map(([t, q]) => (
              <Panel key={t} className="flex flex-col justify-between">
                <p className="font-mono text-sm" style={{ color: gold }}>
                  {t}
                </p>
                <p className="mt-6 text-xl leading-snug font-medium">{q}</p>
              </Panel>
            ))}
          </div>
        </Shell>
      ),
    },

    {
      id: 'sources',
      content: (
        <Shell>
          <Kicker>26 · источники</Kicker>
          <H>Откуда цифры и понятия</H>
          <RowList
            items={[
              { title: 'AlphaFold / AF3', text: 'Nature — структуры и взаимодействия.' },
              { title: 'A-Lab', text: 'Nature, 2023 — автономный синтез за 17 дней.' },
              { title: 'SAMPLE', text: 'Nature Chem. Eng., 2024 — self-driving белки.' },
              { title: 'GNoME', text: 'Скрининг кристаллов + связка с экспериментом.' },
              { title: 'Педдизайн / ethics', text: 'Обратный дизайн, рубрики, приватность, честность.' },
            ]}
          />
        </Shell>
      ),
    },

    {
      id: 'closing',
      content: (
        <Shell>
          <div className="grid h-full min-h-0 grid-cols-[1.15fr_0.85fr] gap-7">
            <div className="flex min-h-0 flex-col justify-between">
              <div>
                <Kicker>27 · спасибо</Kicker>
                <H>Скорость без проверки — риск. Проверка без инструментов — отставание.</H>
                <Lead>
                  Университету нужны оба контура: AI4Science и AI4Education — с понятиями, цифрами и
                  ответственностью человека.
                </Lead>
              </div>
              <Panel>
                <p className="text-2xl font-semibold">Савельев Дмитрий Сергеевич</p>
                <p className="mt-2 text-lg" style={{ color: mute }}>
                  Научный руководитель студенческого общества исследования искусственного интеллекта
                </p>
                <p className="mt-4 font-mono text-sm" style={{ color: ink }}>
                  СПбГУ императрицы Екатерины II · 2026
                </p>
              </Panel>
            </div>
            <Shot src="/ai4/web/lab.jpg" alt="Лаборатория" className="h-full min-h-0" />
          </div>
        </Shell>
      ),
    },
  ],
}
