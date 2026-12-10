import type { ReactNode } from 'react'
import type { DeckDefinition } from '../../types'

const ink = '#104862'
const paper = '#f4f7fa'
const muted = '#3d5363'
const card = '#ffffff'
const line = 'rgb(16 72 98 / 0.12)'

function Shot({
  src,
  alt,
  className = '',
}: {
  src: string
  alt: string
  className?: string
}) {
  return (
    <figure
      className={`relative overflow-hidden rounded-3xl border ${className}`}
      style={{ borderColor: line, background: '#d9e3ea' }}
    >
      <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
    </figure>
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
          <img
            src="/prezident-rf/gorny/image3.png"
            alt="Главный корпус Горного университета"
            className="h-full w-full object-cover"
          />
          <img
            src="/prezident-rf/gorny/image1.jpeg"
            alt="Аудитория Горного университета"
            className="h-full w-full object-cover"
          />
          <img
            src="/prezident-rf/gorny/image2.png"
            alt="Лаборатория Горного университета"
            className="h-full w-full object-cover"
          />
          <img
            src="/prezident-rf/gorny/image3.jpeg"
            alt="Учебный центр Горного университета"
            className="h-full w-full object-cover"
          />
          <img
            src="/prezident-rf/gorny/image2.jpeg"
            alt="Кампус Горного университета"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="flex flex-col justify-between px-12 pb-5">
        <div className="border-l-4 border-[#104862] pl-6">
          <h1 className="text-4xl leading-tight font-bold tracking-tight text-[#104862] sm:text-[2.55rem]">
            AI4Science и AI4Education
          </h1>
          <p className="mt-2 max-w-4xl text-xl font-medium text-[#2c4457]">
            Специализированные модели, научные пайплайны, гипотезы, лаборатории и инструменты обучения
          </p>
          <p className="mt-3 text-xl font-medium text-[#2c4457]">
            Лектор: Савельев Дмитрий Сергеевич
          </p>
          <p className="mt-1 text-lg text-[#3d5363]">
            Научный руководитель студенческого общества исследования искусственного интеллекта
          </p>
        </div>
        <p className="mt-4 text-center text-lg font-medium text-[#104862]">г. Санкт-Петербург, 2026</p>
      </div>
    </div>
  )
}

function GornyMark() {
  return (
    <img
      src="/gorny/logo.png"
      alt="Герб Горного университета"
      className="pointer-events-none absolute top-4 right-5 z-20 h-14 w-auto object-contain sm:top-5 sm:right-6 sm:h-16"
    />
  )
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative flex h-full flex-col overflow-hidden px-10 py-6 pr-24 text-[#102536] sm:px-12 sm:py-7 sm:pr-28"
      style={{ background: paper }}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1.5" style={{ background: ink }} />
      <GornyMark />
      {children}
    </div>
  )
}

function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-sm tracking-wide sm:text-base" style={{ color: ink }}>
      {children}
    </p>
  )
}

function H({ children }: { children: ReactNode }) {
  return (
    <h1 className="font-display mt-1 max-w-5xl text-[2.35rem] leading-tight font-semibold tracking-tight sm:text-4xl">
      {children}
    </h1>
  )
}

function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="mt-1.5 max-w-4xl text-lg leading-snug" style={{ color: muted }}>
      {children}
    </p>
  )
}

function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border px-4 py-3.5 ${className}`}
      style={{ background: card, borderColor: line }}
    >
      {children}
    </div>
  )
}

function Rows({
  items,
  titleWidth = '14rem',
}: {
  items: { n?: string; title: string; text: string }[]
  titleWidth?: string
}) {
  return (
    <ol className="mt-3 flex min-h-0 flex-1 flex-col gap-2">
      {items.map((item, i) => (
        <li
          key={item.title}
          className="grid flex-1 items-center gap-3 rounded-2xl border px-4 py-2.5"
          style={{
            background: card,
            borderColor: line,
            gridTemplateColumns: `2.8rem ${titleWidth} 1fr`,
          }}
        >
          <span className="font-mono text-base" style={{ color: ink }}>
            {item.n ?? String(i + 1).padStart(2, '0')}
          </span>
          <span className="font-display text-xl leading-tight font-medium">{item.title}</span>
          <span className="text-lg leading-snug" style={{ color: muted }}>
            {item.text}
          </span>
        </li>
      ))}
    </ol>
  )
}

function DenseList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 flex min-h-0 flex-1 flex-col gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex flex-1 items-center rounded-2xl border px-4 py-2.5 text-lg leading-snug"
          style={{ background: card, borderColor: line, color: muted }}
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

function ExampleGrid({
  items,
}: {
  items: { name: string; what: string; result: string }[]
}) {
  return (
    <div className="mt-3 grid min-h-0 flex-1 grid-cols-2 gap-2.5">
      {items.map((item) => (
        <Card key={item.name} className="flex flex-col justify-between">
          <div>
            <p className="font-mono text-xs tracking-wide" style={{ color: ink }}>
              {item.name}
            </p>
            <p className="mt-1.5 text-lg font-medium leading-snug">{item.what}</p>
          </div>
          <p className="mt-3 text-base leading-snug" style={{ color: muted }}>
            {item.result}
          </p>
        </Card>
      ))}
    </div>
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
        <Frame>
          <Kicker>01 · план лекции · 70–75 мин</Kicker>
          <H>Что разберём по делу</H>
          <Lead>
            Не обзор «ИИ вообще», а рабочие контуры: где модель уже даёт измеримый эффект и где без
            человека нельзя.
          </Lead>
          <Rows
            titleWidth="15rem"
            items={[
              {
                title: 'AI4Science: модели',
                text: 'AlphaFold, GNoME, научные LLM — что именно умеют и где ошибаются.',
              },
              {
                title: 'Пайплайны и гипотезы',
                text: 'От статьи и датасета до эксперимента: кто проверяет вывод модели.',
              },
              {
                title: 'Автономные лаборатории',
                text: 'A-Lab, SAMPLE, Coscientist — цифры, успехи и спорные места.',
              },
              {
                title: 'AI4Education',
                text: 'Педдизайн, LMS-контуры, обратная связь по рубрикам, академическая честность.',
              },
              {
                title: 'Пилоты в Горном',
                text: 'Что запускать на кафедре за семестр: цели, метрики, запреты.',
              },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'problem',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.1fr_0.9fr] gap-5">
            <div className="flex min-h-0 flex-col">
              <Kicker>02 · проблема</Kicker>
              <H>Почему «просто ChatGPT» недостаточно</H>
              <DenseList
                items={[
                  'Наука: нужна воспроизводимость. Ответ без версии данных, кода и протокола — не результат.',
                  'Образование: нужна компетенция. Сгенерированный текст ≠ умение решать и защищать решение.',
                  'Общие модели путают единицы, цитаты, формулы и «уверенно» выдумывают источники.',
                  'В вузе ставки выше бытового запроса: лабораторная безопасность, оценки, публикации.',
                ]}
              />
            </div>
            <div className="flex min-h-0 flex-col gap-2.5">
              <Card className="flex-1">
                <p className="font-mono text-xs" style={{ color: ink }}>
                  бытовой ИИ
                </p>
                <p className="mt-2 text-xl font-medium">Удобный ответ</p>
                <p className="mt-2 text-base leading-snug" style={{ color: muted }}>
                  Критерий — «похоже на правду» и скорость.
                </p>
              </Card>
              <Card className="flex-1">
                <p className="font-mono text-xs" style={{ color: ink }}>
                  AI4Science / AI4Education
                </p>
                <p className="mt-2 text-xl font-medium">Проверяемый процесс</p>
                <p className="mt-2 text-base leading-snug" style={{ color: muted }}>
                  Критерий — метрика, эксперимент, рубрика, именная ответственность.
                </p>
              </Card>
              <Shot src="/ai4/ai4-hero.jpg" alt="Научный контур ИИ" className="min-h-0 flex-[1.2]" />
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'definitions',
      content: (
        <Frame>
          <Kicker>03 · рабочие определения</Kicker>
          <H>Как будем называть вещи</H>
          <Rows
            titleWidth="15.5rem"
            items={[
              {
                title: 'AI4Science',
                text: 'ИИ внутри научного метода: модели под домен + пайплайн + экспериментальная проверка.',
              },
              {
                title: 'Спец. foundation model',
                text: 'Модель, обученная/донастроенная на научных данных: структуры, спектры, статьи, симуляции.',
              },
              {
                title: 'Научный пайплайн',
                text: 'Цепочка с версиями: данные → модель → валидация → опыт/рецензия → артефакт.',
              },
              {
                title: 'AI4Education',
                text: 'ИИ в проектировании и сопровождении обучения: цели, задания, фидбек, аналитика курса.',
              },
              {
                title: 'Педдизайн',
                text: 'Обратный дизайн: сначала исходы и доказательства, потом активности и материалы.',
              },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'science-open',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1fr_1fr] gap-5">
            <div className="flex min-h-0 flex-col">
              <Kicker>Часть I · AI4Science</Kicker>
              <H>От предсказания к веществу и протоколу</H>
              <Lead>
                Типичный разрыв: модель предлагает миллионы кандидатов, а лаборатория успевает проверить
                единицы. AI4Science как раз про закрытие этого разрыва.
              </Lead>
              <DenseList
                items={[
                  'Биология: структуры белков и комплексов (AlphaFold / AlphaFold 3).',
                  'Материалы: стабильные кристаллические кандидаты (GNoME + Materials Project).',
                  'Химия: планирование синтеза и работа с роботизированным стендом (Coscientist, A-Lab).',
                  'Агентные контуры: LLM ставит шаги, робот/симулятор исполняет, человек аудирует.',
                ]}
              />
            </div>
            <Shot src="/ai4/ai4-foundation.jpg" alt="Научные foundation-модели" className="h-full min-h-0" />
          </div>
        </Frame>
      ),
    },
    {
      id: 'af-gnome',
      content: (
        <Frame>
          <Kicker>04 · кейсы моделей</Kicker>
          <H>Что уже сработало в науке</H>
          <ExampleGrid
            items={[
              {
                name: 'AlphaFold / AF3',
                what: 'Предсказание 3D-структур белков и взаимодействий.',
                result:
                  'Ускорил структурную биологию; не заменяет кристаллографию/крио-ЭМ на спорных случаях.',
              },
              {
                name: 'GNoME (DeepMind)',
                what: 'Поиск стабильных неорганических кристаллических структур.',
                result:
                  'Сотни тысяч/миллионы кандидатов; ценность появляется только после синтеза и проверки.',
              },
              {
                name: 'Научные LLM',
                what: 'Поиск по корпусу статей, извлечение протоколов, черновик обзора.',
                result:
                  'Полезны как ассистент литературы; цитаты и числа требуют ручной верификации.',
              },
              {
                name: 'Доменные модели',
                what: 'Молекулы, материалы, климат, геоданные, техдокументация.',
                result:
                  'Выигрывают у общего чата на форматах дисциплины: единицы, спектры, уравнения.',
              },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'pipeline-concrete',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[0.9fr_1.1fr] gap-5">
            <Shot src="/ai4/ai4-pipeline.jpg" alt="Научный пайплайн" className="h-full min-h-0" />
            <div className="flex min-h-0 flex-col">
              <Kicker>05 · научный пайплайн</Kicker>
              <H>Пример: от статьи к опыту</H>
              <Rows
                titleWidth="11.5rem"
                items={[
                  {
                    n: '01',
                    title: 'Корпус',
                    text: 'PDF/патенты → извлечение рецептур синтеза (NLP по литературе).',
                  },
                  {
                    n: '02',
                    title: 'Скрининг',
                    text: 'Модель стабильности/свойств отсеивает заведомо слабые кандидаты.',
                  },
                  {
                    n: '03',
                    title: 'План опыта',
                    text: 'Активное обучение выбирает следующий синтез под бюджет времени.',
                  },
                  {
                    n: '04',
                    title: 'Исполнение',
                    text: 'Робот/лаборант: навески, нагрев, XRD/спектр, лог параметров.',
                  },
                  {
                    n: '05',
                    title: 'Решение',
                    text: 'Человек подтверждает фазу/свойство; неудача тоже пишется в датасет.',
                  },
                ]}
              />
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'hypothesis-concrete',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.1fr_0.9fr] gap-5">
            <div className="flex min-h-0 flex-col">
              <Kicker>06 · гипотезы</Kicker>
              <H>Генерация ≠ доказательство</H>
              <Lead>
                Система может предложить 50 механизмов реакции. Научный результат — только те, что
                выдержали контрольный эксперимент.
              </Lead>
              <div className="mt-3 grid min-h-0 flex-1 grid-cols-2 gap-2.5">
                <Card className="flex flex-col">
                  <p className="font-display text-2xl font-medium">Модель делает</p>
                  <ul className="mt-3 space-y-2 text-base leading-snug" style={{ color: muted }}>
                    <li>Варианты гипотез и аналогий</li>
                    <li>Предсказание измеряемой величины</li>
                    <li>Приоритезацию дешёвых проверок</li>
                    <li>Черновик протокола и рисков</li>
                  </ul>
                </Card>
                <Card className="flex flex-col">
                  <p className="font-display text-2xl font-medium">Человек обязан</p>
                  <ul className="mt-3 space-y-2 text-base leading-snug" style={{ color: muted }}>
                    <li>Сделать гипотезу фальсифицируемой</li>
                    <li>Задать контроль и слепой тест</li>
                    <li>Отклонить «красивую» ошибку</li>
                    <li>Подписать вывод своим именем</li>
                  </ul>
                </Card>
              </div>
            </div>
            <Shot src="/ai4/ai4-hypothesis.jpg" alt="Проверка гипотез" className="h-full min-h-0" />
          </div>
        </Frame>
      ),
    },
    {
      id: 'labs',
      content: (
        <Frame>
          <Kicker>07 · интеллектуальные лаборатории</Kicker>
          <H>Конкретные платформы и цифры</H>
          <ExampleGrid
            items={[
              {
                name: 'A-Lab · Berkeley / Nature 2023',
                what: 'Автономный синтез неорганических порошков: расчёт + NLP-рецепты + робот.',
                result:
                  'За 17 дней непрерывной работы: 36 соединений из 57 целевых (оксиды, фосфаты).',
              },
              {
                name: 'SAMPLE · Nature Chem. Eng. 2024',
                what: 'Self-driving платформа инженерии белков (glycoside hydrolase).',
                result:
                  'Агенты нашли варианты термостабильнее исходных ≥12 °C, обойдя <2% пространства.',
              },
              {
                name: 'Coscientist',
                what: 'LLM-агент планирует и оптимизирует реакцию, стыкуясь с оборудованием.',
                result: 'Демонстрирует end-to-end контур «план → робот → измерение».',
              },
              {
                name: 'Virtual Lab / агентные команды',
                what: 'Несколько ролей LLM (химик, критик, CS) + AlphaFold/docking.',
                result:
                  'Пример: 92 кандидата нанотел; часть затем проверена экспериментально.',
              },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'labs-caveat',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1fr_1fr] gap-5">
            <div className="flex min-h-0 flex-col">
              <Kicker>08 · осторожность</Kicker>
              <H>Почему «автономная лаборатория» — не магия</H>
              <DenseList
                items={[
                  'A-Lab: успех синтеза сопровождался критикой точности автоматической идентификации фаз.',
                  'Робот ускоряет цикл, но интерпретация спектров/XRD часто требует эксперта.',
                  'Ошибки датчиков и «грязные» метки портят обучение агента (кейс SAMPLE: ложная термостабильность).',
                  'Цель и границы безопасности всегда задаёт человек: что искать и чего нельзя трогать.',
                ]}
              />
            </div>
            <div className="flex min-h-0 flex-col gap-2.5">
              <Shot src="/ai4/ai4-lab.jpg" alt="Автономная лаборатория" className="min-h-0 flex-[1.4]" />
              <Card>
                <p className="text-lg font-medium">Рабочая формула</p>
                <p className="mt-2 text-base leading-snug" style={{ color: muted }}>
                  Автономия = планирование + исполнение + лог. Истина = независимая проверка человеком.
                </p>
              </Card>
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'science-checklist',
      content: (
        <Frame>
          <Kicker>09 · чек-лист AI4Science</Kicker>
          <H>Перед тем как верить выводу модели</H>
          <Rows
            titleWidth="13rem"
            items={[
              {
                title: 'Данные',
                text: 'Откуда датасет? Есть ли утечка теста в обучение? Какие единицы и пропуски?',
              },
              {
                title: 'Базовая линия',
                text: 'Лучше ли модель простого правила / известного метода на том же наборе?',
              },
              {
                title: 'Внешняя валидация',
                text: 'Держит ли результат другой лаборатории / другой партии сырья?',
              },
              {
                title: 'Отказ от вывода',
                text: 'Умеет ли система сказать «не знаю» вместо уверенной галлюцинации?',
              },
              {
                title: 'Артефакты',
                text: 'Сохранены код, seed, версии пакетов, сырые спектры — можно повторить.',
              },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'bridge',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] gap-5">
            <div className="flex min-h-0 flex-col">
              <Kicker>10 · мост к образованию</Kicker>
              <H>Те же принципы — другая цель</H>
              <Rows
                titleWidth="12rem"
                items={[
                  {
                    title: 'В науке',
                    text: 'Цель — знание о мире. Метрика — воспроизводимый факт/свойство.',
                  },
                  {
                    title: 'В обучении',
                    text: 'Цель — компетенция студента. Метрика — выполнение рубрики и защита.',
                  },
                  {
                    title: 'Общее',
                    text: 'Пайплайн, логирование, человек-владелец, запрет выдавать черновик за итог.',
                  },
                  {
                    title: 'Разница',
                    text: 'В аудитории нельзя «сломать» эксперимент так же явно, как в лаборатории — риск скрытый.',
                  },
                ]}
              />
            </div>
            <Shot src="/ai4/ai4-education.jpg" alt="ИИ в образовании" className="h-full min-h-0" />
          </div>
        </Frame>
      ),
    },
    {
      id: 'edu-open',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1fr_1fr] gap-5">
            <div className="flex min-h-0 flex-col">
              <Kicker>Часть II · AI4Education</Kicker>
              <H>Где ИИ реально экономит часы преподавателя</H>
              <DenseList
                items={[
                  'Черновик рабочей программы / фонда оценочных средств по ГОС и РПД.',
                  'Генерация вариантов задач одной сложности (с ручной выбраковкой).',
                  'Первичный разбор письменных работ по рубрике до финальной оценки.',
                  'Сводка по потоку: какие темы «провалились» на контрольной.',
                  'Тренажёры: пошаговые подсказки в симуляторе/виртуальной лаборатории.',
                ]}
              />
            </div>
            <Shot src="/ai4/ai4-peddesign.jpg" alt="Педагогический дизайн" className="h-full min-h-0" />
          </div>
        </Frame>
      ),
    },
    {
      id: 'ped-design',
      content: (
        <Frame>
          <Kicker>11 · педагогический дизайн</Kicker>
          <H>Пример: модуль «Анализ данных эксперимента»</H>
          <Rows
            titleWidth="14rem"
            items={[
              {
                n: '01',
                title: 'Исход',
                text: 'Студент строит пайплайн обработки сигнала и объясняет выбор метода.',
              },
              {
                n: '02',
                title: 'Доказательство',
                text: 'Ноутбук + отчёт + 7-минутная защита; рубрика: метод, ошибки, выводы.',
              },
              {
                n: '03',
                title: 'Роль ИИ',
                text: 'Черновик заданий, альтернативные датасеты, комментарии к типовым багам кода.',
              },
              {
                n: '04',
                title: 'Запрет ИИ',
                text: 'Финальная интерпретация графика и устный ответ «почему этот метод» — без модели.',
              },
              {
                n: '05',
                title: 'Метрика пилота',
                text: 'Время проверки ↓, доля работ с полной рубрикой ↑, жалобы на несправедливый фидбек ↓.',
              },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'feedback-concrete',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[0.9fr_1.1fr] gap-5">
            <Shot src="/ai4/ai4-feedback.jpg" alt="Обратная связь" className="h-full min-h-0" />
            <div className="flex min-h-0 flex-col">
              <Kicker>12 · обратная связь</Kicker>
              <H>Как выглядит полезный автоматический фидбек</H>
              <DenseList
                items={[
                  'Формат: «критерий → наблюдение → что исправить» (не общая оценка «хорошо»).',
                  'Пример: «В разделе методов нет единиц измерения расхода — добавьте м³/ч и источник».',
                  'Эскалация: спор по смыслу / плагиат / этика → только преподаватель.',
                  'Лог: какой промпт/рубрика использовались, чтобы аудит был возможен.',
                  'Студент видит политику курса: где ИИ-помощник разрешён и как его указывать.',
                ]}
              />
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'integrity',
      content: (
        <Frame>
          <Kicker>13 · академическая честность</Kicker>
          <H>Политика курса важнее детектора</H>
          <div className="mt-3 grid min-h-0 flex-1 grid-cols-2 gap-2.5">
            <Card className="flex flex-col">
              <p className="font-display text-2xl font-medium">Разрешить явно</p>
              <ul className="mt-3 space-y-2 text-base leading-snug" style={{ color: muted }}>
                <li>Редактура текста и перевод</li>
                <li>Разбор ошибки компиляции</li>
                <li>Генерация плана обзора литературы</li>
                <li>С обязательным указанием инструмента</li>
              </ul>
            </Card>
            <Card className="flex flex-col">
              <p className="font-display text-2xl font-medium">Закрыть или контролировать</p>
              <ul className="mt-3 space-y-2 text-base leading-snug" style={{ color: muted }}>
                <li>Итоговая контрольная в аудитории</li>
                <li>Устная защита и «белый лист»</li>
                <li>Индивидуальный датасет / полевые данные</li>
                <li>Сравнение с процессом: черновики, git, журнал</li>
              </ul>
            </Card>
            <Card className="col-span-2">
              <p className="text-lg leading-snug" style={{ color: muted }}>
                Детекторы ИИ дают ложные срабатывания. Надёжнее менять форму evidencing: процесс + защита +
                уникальные данные, а не охота за «процентом ИИ».
              </p>
            </Card>
          </div>
        </Frame>
      ),
    },
    {
      id: 'teacher',
      content: (
        <Frame>
          <Kicker>14 · роль преподавателя</Kicker>
          <H>Куда уходит сэкономленное время</H>
          <Rows
            titleWidth="14rem"
            items={[
              {
                title: 'Снимаем',
                text: 'Набор однотипных вариантов, первичный скрининг орфографии/структуры отчёта.',
              },
              {
                title: 'Оставляем',
                text: 'Постановка целей модуля, сложные кейсы, этика, мотивация, спорные оценки.',
              },
              {
                title: 'Добавляем',
                text: 'Аудит ИИ-контура: какие ошибки модель пропускает системно.',
              },
              {
                title: 'Риск',
                text: 'Если отдать финальную оценку модели — теряется доверие и юридическая ясность.',
              },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'gorny-pilots',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.1fr_0.9fr] gap-5">
            <div className="flex min-h-0 flex-col">
              <Kicker>15 · пилоты для Горного</Kicker>
              <H>Три сценария на один семестр</H>
              <DenseList
                items={[
                  'НИРС: ассистент литературы + проверка всех ссылок студентом; сдача списка с пометками «проверено».',
                  'Лабораторный практикум: ИИ генерирует черновик инструкции; преподаватель утверждает; студент пишет сырые данные вручную.',
                  'Письменные работы: рубрика из 5 критериев + автофидбек; оценка и допуск к защите — только человек.',
                ]}
              />
            </div>
            <div className="flex min-h-0 flex-col gap-2.5">
              <Card className="flex-1">
                <p className="font-mono text-xs" style={{ color: ink }}>
                  метрики пилота
                </p>
                <ul className="mt-3 space-y-2 text-base leading-snug" style={{ color: muted }}>
                  <li>Часы преподавателя на проверку</li>
                  <li>Доля работ с полным комплектом критериев</li>
                  <li>Число инцидентов честности</li>
                  <li>Опрос: понятность фидбека</li>
                </ul>
              </Card>
              <Shot src="/ai4/ai4-hero.jpg" alt="Пилоты в университете" className="min-h-0 flex-1" />
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'pilot-runbook',
      content: (
        <Frame>
          <Kicker>16 · как запустить пилот за 4 недели</Kicker>
          <H>Короткий runbook</H>
          <Rows
            titleWidth="12rem"
            items={[
              {
                n: 'Нед. 1',
                title: 'Цель и запреты',
                text: 'Одна боль (например, проверка отчётов). Письменная политика для группы.',
              },
              {
                n: 'Нед. 2',
                title: 'Контур',
                text: 'Рубрика, промпт, кто имеет доступ к работам, где хранятся логи.',
              },
              {
                n: 'Нед. 3',
                title: 'Прогон',
                text: '10–15 работ: сравниваем автофидбек и разбор преподавателя.',
              },
              {
                n: 'Нед. 4',
                title: 'Решение',
                text: 'Оставить / править рубрику / отключить. Фиксируем вывод для кафедры.',
              },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'society',
      content: (
        <Frame>
          <Kicker>17 · студенческое общество ИИ</Kicker>
          <H>Что общество может делать практически</H>
          <div className="mt-3 grid min-h-0 flex-1 grid-cols-3 gap-2.5">
            {[
              [
                'Разборы кейсов',
                'Ежемесячный разбор: AlphaFold-ошибка, спор A-Lab, политика ИИ на курсе.',
              ],
              [
                'Песочница',
                'Общий регламент: какие API можно, какие данные нельзя выгружать.',
              ],
              [
                'Пилоты с кафедрами',
                '1–2 совместных эксперимента в семестр с измеримым отчётом.',
              ],
              [
                'Шаблон политики',
                'Готовый текст «как указывать ИИ в работе» для преподавателей.',
              ],
              [
                'Чек-листы',
                'Карточки: проверка ссылок, единиц, воспроизводимости ноутбука.',
              ],
              [
                'Витрина',
                'Публичный список пилотов: что сработало, что закрыли и почему.',
              ],
            ].map(([title, text]) => (
              <Card key={title}>
                <p className="font-display text-xl font-medium">{title}</p>
                <p className="mt-2 text-base leading-snug" style={{ color: muted }}>
                  {text}
                </p>
              </Card>
            ))}
          </div>
        </Frame>
      ),
    },
    {
      id: 'risks',
      content: (
        <Frame>
          <Kicker>18 · риски одним экраном</Kicker>
          <H>Наука и обучение: что ломается одинаково</H>
          <Rows
            titleWidth="13rem"
            items={[
              {
                title: 'Галлюцинации',
                text: 'Ложная структура / ложная цитата. Лечение: внешняя проверка и отказ модели.',
              },
              {
                title: 'Утечка данных',
                text: 'Студенческие работы и лабораторные журналы в публичный сервис.',
              },
              {
                title: 'Смещение',
                text: 'Модель хуже помогает отдельным группам или типам задач.',
              },
              {
                title: 'Зависимость',
                text: 'Студент/исследователь теряет навык самостоятельно формулировать и считать.',
              },
              {
                title: 'Вендор-лок',
                text: 'Смена тарифа/политики API роняет учебный или научный контур.',
              },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'conclusions',
      content: (
        <Frame>
          <Kicker>19 · выводы</Kicker>
          <H>Что унести с собой</H>
          <DenseList
            items={[
              'AI4Science — это AlphaFold/GNoME + пайплайн + лаборатория (A-Lab, SAMPLE), а не «умный чат».',
              'Гипотезу модели засчитывают только после эксперимента и аудита человеком.',
              'AI4Education экономит время на черновиках и фидбеке; стандарт и оценку ставит преподаватель.',
              'Политика курса и форма заданий важнее любых детекторов текста.',
              'В Горном начинать с маленького пилота: одна боль, одна группа, четыре недели, четыре метрики.',
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'questions',
      content: (
        <Frame>
          <div className="flex h-full flex-col justify-between gap-4">
            <div>
              <Kicker>20 · дискуссия</Kicker>
              <H>Вопросы для разбора</H>
              <Lead>Три опоры для обсуждения на кафедрах и в обществе.</Lead>
            </div>
            <div className="grid min-h-0 flex-1 grid-cols-3 gap-3">
              <Card className="flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs" style={{ color: ink }}>
                    наука
                  </p>
                  <p className="mt-3 text-xl font-medium leading-snug">
                    Какой результат вашей лаборатории нельзя принимать от модели без повторного опыта?
                  </p>
                </div>
              </Card>
              <Card className="flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs" style={{ color: ink }}>
                    обучение
                  </p>
                  <p className="mt-3 text-xl font-medium leading-snug">
                    Какое задание на вашем курсе сейчас легче всего «сдать» генеративной моделью?
                  </p>
                </div>
              </Card>
              <Card className="flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs" style={{ color: ink }}>
                    управление
                  </p>
                  <p className="mt-3 text-xl font-medium leading-snug">
                    Какую одну метрику вы примете за успех пилота за семестр?
                  </p>
                </div>
              </Card>
            </div>
            <p className="text-base" style={{ color: muted }}>
              Савельев Дмитрий Сергеевич · студенческое общество исследования искусственного интеллекта
            </p>
          </div>
        </Frame>
      ),
    },
    {
      id: 'sources',
      content: (
        <Frame>
          <Kicker>21 · источники и ориентиры</Kicker>
          <H>От чего отталкиваться дальше</H>
          <Rows
            titleWidth="16rem"
            items={[
              {
                title: 'AlphaFold / AF3',
                text: 'Nature: предсказание структур и биомолекулярных взаимодействий.',
              },
              {
                title: 'A-Lab (Szymanski et al.)',
                text: 'Nature, 2023: автономный синтез неорганических материалов за 17 дней.',
              },
              {
                title: 'SAMPLE',
                text: 'Nature Chemical Engineering, 2024: self-driving инженерия белков.',
              },
              {
                title: 'GNoME + Materials Project',
                text: 'Масштабный скрининг кристаллических кандидатов и связка с экспериментом.',
              },
              {
                title: 'Learning design / EdTech ethics',
                text: 'Обратный дизайн курса, рубрики, приватность, академическая честность.',
              },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'closing',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.15fr_0.85fr] gap-5">
            <div className="flex min-h-0 flex-col justify-between">
              <div>
                <Kicker>22 · завершение</Kicker>
                <H>Спасибо за внимание</H>
                <Lead>
                  Скорость без проверки — риск. Проверка без инструментов — отставание. Университету нужны
                  оба контура: AI4Science и AI4Education.
                </Lead>
              </div>
              <Card>
                <p className="text-2xl font-medium">Савельев Дмитрий Сергеевич</p>
                <p className="mt-2 text-lg" style={{ color: muted }}>
                  Научный руководитель студенческого общества исследования искусственного интеллекта
                </p>
                <p className="mt-3 font-mono text-sm" style={{ color: ink }}>
                  Санкт-Петербургский горный университет императрицы Екатерины II · 2026
                </p>
              </Card>
            </div>
            <Shot src="/ai4/ai4-lab.jpg" alt="Итог лекции" className="h-full min-h-0" />
          </div>
        </Frame>
      ),
    },
  ],
}
