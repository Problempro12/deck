import type { ReactNode } from 'react'
import type { DeckDefinition } from '../../types'

const ink = '#104862'
const paper = '#f3f6f9'
const mute = '#4a6170'

function Crest({ className = '' }: { className?: string }) {
  return (
    <img
      src="/gorny/logo.png"
      alt=""
      className={`pointer-events-none absolute z-20 h-12 w-auto object-contain opacity-90 sm:h-14 ${className}`}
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
            Где ИИ уже помогает науке и учёбе — и где без человека нельзя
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

/** Светлый кадр: воздух + крупный тезис */
function Light({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden px-14 py-10 pr-28" style={{ background: paper }}>
      <div className="absolute inset-y-0 left-0 w-1.5" style={{ background: ink }} />
      <Crest className="top-6 right-6" />
      {children}
    </div>
  )
}

/** Тёмный раздел — почти пустой экран */
function Ink({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex h-full flex-col justify-center overflow-hidden px-16 py-12 text-white" style={{ background: ink }}>
      <Crest className="top-6 right-6 brightness-0 invert opacity-80" />
      {children}
    </div>
  )
}

/** Фото на весь кадр + текст */
function Bleed({
  src,
  children,
  align = 'bottom',
}: {
  src: string
  children: ReactNode
  align?: 'bottom' | 'center'
}) {
  return (
    <div className="relative flex h-full overflow-hidden text-white">
      <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a1c28]/92 via-[#0a1c28]/45 to-[#0a1c28]/15" />
      <Crest className="top-6 right-6 brightness-0 invert opacity-85" />
      <div
        className={`relative z-10 flex w-full flex-col px-14 py-12 pr-28 ${
          align === 'center' ? 'h-full justify-center' : 'mt-auto'
        }`}
      >
        {children}
      </div>
    </div>
  )
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className="font-mono text-base tracking-[0.14em] uppercase"
      style={{ color: light ? 'rgb(216 178 106)' : ink }}
    >
      {children}
    </p>
  )
}

function Title({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <h1
      className="font-display mt-4 max-w-[18ch] text-6xl leading-[1.02] font-semibold tracking-[-0.03em]"
      style={{ color: light ? '#fff' : '#102536' }}
    >
      {children}
    </h1>
  )
}

function Lines({ items, light = false }: { items: string[]; light?: boolean }) {
  return (
    <ul className="mt-10 space-y-5">
      {items.map((item) => (
        <li
          key={item}
          className="max-w-[28ch] text-3xl leading-snug font-medium"
          style={{ color: light ? 'rgb(255 255 255 / 0.88)' : mute }}
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

function BigNumber({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col justify-end">
      <p className="font-display text-[7.5rem] leading-none font-semibold tracking-[-0.04em]" style={{ color: ink }}>
        {value}
      </p>
      <p className="mt-6 max-w-[22ch] text-3xl leading-snug" style={{ color: mute }}>
        {label}
      </p>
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
      id: 'hook',
      content: (
        <Ink>
          <Eyebrow light>70–75 минут</Eyebrow>
          <p className="font-display mt-6 max-w-[16ch] text-6xl leading-[1.05] font-semibold tracking-[-0.03em]">
            ИИ уже считает быстрее, чем мы успеваем проверять.
          </p>
        </Ink>
      ),
    },

    {
      id: 'agenda',
      content: (
        <Light>
          <Eyebrow>План</Eyebrow>
          <Title>Четыре остановки</Title>
          <div className="mt-12 grid flex-1 grid-cols-2 gap-x-16 gap-y-10">
            {[
              ['01', 'Модели', 'AlphaFold, GNoME — что уже умеют'],
              ['02', 'Лаборатории', 'A-Lab, SAMPLE — цифры и споры'],
              ['03', 'Учёба', 'Где ИИ снимает рутину'],
              ['04', 'Горный', 'Три пилота на семестр'],
            ].map(([n, t, d]) => (
              <div key={n} className="border-t pt-5" style={{ borderColor: 'rgb(16 72 98 / 0.2)' }}>
                <p className="font-mono text-lg" style={{ color: ink }}>
                  {n}
                </p>
                <p className="font-display mt-2 text-4xl font-semibold">{t}</p>
                <p className="mt-3 text-2xl" style={{ color: mute }}>
                  {d}
                </p>
              </div>
            ))}
          </div>
        </Light>
      ),
    },

    {
      id: 'not-chat',
      content: (
        <Light>
          <Eyebrow>Проблема</Eyebrow>
          <Title>Обычный чат для науки и учёбы слаб</Title>
          <Lines
            items={[
              'Путает формулы и ссылки',
              'Звучит уверенно, когда врёт',
              'Не оставляет следа для проверки',
            ]}
          />
        </Light>
      ),
    },

    {
      id: 'two-fields',
      content: (
        <Light>
          <Eyebrow>Два имени</Eyebrow>
          <div className="mt-8 grid min-h-0 flex-1 grid-cols-2 gap-10">
            <div className="flex flex-col justify-between border-l-4 pl-6" style={{ borderColor: ink }}>
              <div>
                <p className="font-mono text-lg" style={{ color: ink }}>
                  AI4Science
                </p>
                <p className="font-display mt-4 text-5xl leading-tight font-semibold">
                  Ускорить проверку гипотез
                </p>
              </div>
              <p className="text-3xl" style={{ color: mute }}>
                Модель предлагает. Опыт решает.
              </p>
            </div>
            <div className="flex flex-col justify-between border-l-4 pl-6" style={{ borderColor: '#d8b26a' }}>
              <div>
                <p className="font-mono text-lg" style={{ color: ink }}>
                  AI4Education
                </p>
                <p className="font-display mt-4 text-5xl leading-tight font-semibold">
                  Ускорить подготовку курса
                </p>
              </div>
              <p className="text-3xl" style={{ color: mute }}>
                Модель черновит. Вы утверждаете.
              </p>
            </div>
          </div>
        </Light>
      ),
    },

    {
      id: 'part1',
      content: (
        <Bleed src="/ai4/ai4-foundation.jpg" align="center">
          <Eyebrow light>Часть I</Eyebrow>
          <p className="font-display mt-4 max-w-[14ch] text-6xl leading-[1.02] font-semibold tracking-[-0.03em]">
            AI4Science
          </p>
          <p className="mt-6 max-w-[22ch] text-3xl text-white/80">От предсказания — к веществу</p>
        </Bleed>
      ),
    },

    {
      id: 'alphafold',
      content: (
        <Light>
          <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] gap-10">
            <div className="flex flex-col">
              <Eyebrow>Биология</Eyebrow>
              <Title>AlphaFold считает структуру белка за минуты</Title>
              <Lines items={['Раньше на это уходили годы', 'AF3 берёт и комплексы молекул', 'Спорное — всё равно в лабораторию']} />
            </div>
            <div
              className="relative overflow-hidden rounded-[1.75rem]"
              style={{ background: '#d9e3ea' }}
            >
              <img src="/ai4/ai4-foundation.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
        </Light>
      ),
    },

    {
      id: 'gnome',
      content: (
        <Light>
          <Eyebrow>Материалы · GNoME</Eyebrow>
          <div className="mt-6 flex min-h-0 flex-1 flex-col justify-between">
            <Title>Сотни тысяч кристаллов — пока только на бумаге</Title>
            <BigNumber value="10⁵+" label="кандидатов от модели. Материал начинается после синтеза." />
          </div>
        </Light>
      ),
    },

    {
      id: 'gap',
      content: (
        <Ink>
          <Eyebrow light>Разрыв</Eyebrow>
          <p className="font-display mt-6 max-w-[15ch] text-6xl leading-[1.05] font-semibold tracking-[-0.03em]">
            Считать мы успеваем. Проверять — нет.
          </p>
          <p className="mt-10 max-w-[28ch] text-3xl text-white/75">
            ИИ полезен там, где закрывает именно этот разрыв.
          </p>
        </Ink>
      ),
    },

    {
      id: 'alab',
      content: (
        <Bleed src="/ai4/ai4-lab.jpg">
          <Eyebrow light>A-Lab · Berkeley · Nature 2023</Eyebrow>
          <p className="font-display mt-3 max-w-[18ch] text-5xl leading-[1.05] font-semibold tracking-[-0.03em]">
            17 дней. 36 соединений из 57.
          </p>
          <p className="mt-6 max-w-[32ch] text-2xl text-white/80">
            Робот искал рецепты, крутил синтез. Потом спорили: автомат иногда путал фазы.
          </p>
        </Bleed>
      ),
    },

    {
      id: 'sample',
      content: (
        <Light>
          <Eyebrow>SAMPLE · 2024</Eyebrow>
          <Title>Четыре агента искали более стойкие ферменты</Title>
          <div className="mt-12 grid flex-1 grid-cols-2 gap-12">
            <BigNumber value="+12°" label="и выше к термостабильности" />
            <BigNumber value="<2%" label="пространства последовательностей обошли" />
          </div>
        </Light>
      ),
    },

    {
      id: 'human',
      content: (
        <Light>
          <Eyebrow>Правило</Eyebrow>
          <Title>Робот ускоряет цикл. Истину подписывает человек</Title>
          <Lines
            items={[
              'Датчик ошибся — агент учится на мусоре',
              '«Красивый» спектр ≠ верное соединение',
              'Цель опыта задаём мы',
            ]}
          />
        </Light>
      ),
    },

    {
      id: 'hypotheses',
      content: (
        <Bleed src="/ai4/ai4-hypothesis.jpg">
          <Eyebrow light>Гипотезы</Eyebrow>
          <p className="font-display mt-3 max-w-[16ch] text-5xl leading-[1.05] font-semibold">
            Придумать можно пятьдесят. Доказать — единицы.
          </p>
        </Bleed>
      ),
    },

    {
      id: 'five-questions',
      content: (
        <Light>
          <Eyebrow>Перед тем как верить</Eyebrow>
          <Title>Пять вопросов</Title>
          <ol className="mt-10 space-y-4">
            {[
              'Откуда данные?',
              'Есть ли простая база, которую модель бьёт?',
              'Повторит ли результат другая лаборатория?',
              'Умеет ли система сказать «не знаю»?',
              'Сохранены код и сырые измерения?',
            ].map((q, i) => (
              <li key={q} className="flex items-baseline gap-5 text-3xl font-medium" style={{ color: mute }}>
                <span className="font-mono text-xl" style={{ color: ink }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{q}</span>
              </li>
            ))}
          </ol>
        </Light>
      ),
    },

    {
      id: 'bridge',
      content: (
        <Ink>
          <Eyebrow light>Мост</Eyebrow>
          <p className="font-display mt-6 max-w-[16ch] text-6xl leading-[1.05] font-semibold tracking-[-0.03em]">
            В учёбе та же логика. Другая цель.
          </p>
          <p className="mt-10 max-w-[26ch] text-3xl text-white/75">
            Наука ищет факт. Учёба растит навык, который студент защитит.
          </p>
        </Ink>
      ),
    },

    {
      id: 'part2',
      content: (
        <Bleed src="/ai4/ai4-education.jpg" align="center">
          <Eyebrow light>Часть II</Eyebrow>
          <p className="font-display mt-4 max-w-[14ch] text-6xl leading-[1.02] font-semibold tracking-[-0.03em]">
            AI4Education
          </p>
          <p className="mt-6 max-w-[24ch] text-3xl text-white/80">Меньше рутины. Больше смысла.</p>
        </Bleed>
      ),
    },

    {
      id: 'teacher-time',
      content: (
        <Light>
          <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] gap-10">
            <div>
              <Eyebrow>Преподаватель</Eyebrow>
              <Title>Черновики — да. Оценку — нет</Title>
              <Lines
                items={[
                  'Варианты задач',
                  'Первый разбор по рубрике',
                  'Сводка по потоку',
                ]}
              />
            </div>
            <div className="relative overflow-hidden rounded-[1.75rem]">
              <img src="/ai4/ai4-peddesign.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
        </Light>
      ),
    },

    {
      id: 'module',
      content: (
        <Light>
          <Eyebrow>Пример</Eyebrow>
          <Title>Модуль «Анализ данных эксперимента»</Title>
          <div className="mt-12 space-y-6">
            {[
              ['Исход', 'Студент объясняет выбор метода'],
              ['Сдача', 'Ноутбук + отчёт + короткая защита'],
              ['ИИ', 'Черновик заданий и ловли типовых ошибок'],
              ['Без ИИ', 'Устный ответ «почему именно так»'],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[10rem_1fr] items-baseline gap-6">
                <p className="font-mono text-xl" style={{ color: ink }}>
                  {k}
                </p>
                <p className="text-3xl font-medium" style={{ color: mute }}>
                  {v}
                </p>
              </div>
            ))}
          </div>
        </Light>
      ),
    },

    {
      id: 'feedback',
      content: (
        <Bleed src="/ai4/ai4-feedback.jpg">
          <Eyebrow light>Обратная связь</Eyebrow>
          <p className="font-display mt-3 max-w-[18ch] text-5xl leading-[1.05] font-semibold">
            Не «хорошо». Критерий и что исправить.
          </p>
        </Bleed>
      ),
    },

    {
      id: 'honesty',
      content: (
        <Light>
          <Eyebrow>Честность</Eyebrow>
          <Title>Правила курса сильнее детектора</Title>
          <div className="mt-12 grid flex-1 grid-cols-2 gap-16">
            <div>
              <p className="font-display text-4xl font-semibold">Можно</p>
              <ul className="mt-6 space-y-4 text-3xl" style={{ color: mute }}>
                <li>Правка и перевод</li>
                <li>Разбор ошибки в коде</li>
                <li>План обзора — с пометкой</li>
              </ul>
            </div>
            <div>
              <p className="font-display text-4xl font-semibold">Под контролем</p>
              <ul className="mt-6 space-y-4 text-3xl" style={{ color: mute }}>
                <li>Контрольная в аудитории</li>
                <li>Устная защита</li>
                <li>Свои данные и журнал</li>
              </ul>
            </div>
          </div>
        </Light>
      ),
    },

    {
      id: 'gorny',
      content: (
        <Light>
          <Eyebrow>Горный</Eyebrow>
          <Title>Три пилота на этот семестр</Title>
          <div className="mt-12 space-y-8">
            {[
              ['01', 'НИРС', 'ИИ помогает со списком статей. Ссылки студент проверяет сам.'],
              ['02', 'Лаба', 'ИИ пишет черновик инструкции. Утверждает преподаватель.'],
              ['03', 'Отчёты', 'Авторазбор по рубрике. Оценку ставит человек.'],
            ].map(([n, t, d]) => (
              <div key={n} className="grid grid-cols-[4rem_10rem_1fr] items-baseline gap-4">
                <p className="font-mono text-2xl" style={{ color: ink }}>
                  {n}
                </p>
                <p className="font-display text-3xl font-semibold">{t}</p>
                <p className="text-2xl" style={{ color: mute }}>
                  {d}
                </p>
              </div>
            ))}
          </div>
        </Light>
      ),
    },

    {
      id: 'four-weeks',
      content: (
        <Ink>
          <Eyebrow light>Запуск</Eyebrow>
          <p className="font-display mt-6 max-w-[14ch] text-6xl leading-[1.05] font-semibold tracking-[-0.03em]">
            Четыре недели — и решение.
          </p>
          <div className="mt-14 grid max-w-4xl grid-cols-4 gap-8">
            {['Боль и правила', 'Рубрика и доступ', 'Прогон на 15 работах', 'Оставить или закрыть'].map(
              (t, i) => (
                <div key={t}>
                  <p className="font-mono text-lg text-[#d8b26a]">{String(i + 1).padStart(2, '0')}</p>
                  <p className="mt-3 text-2xl leading-snug text-white/85">{t}</p>
                </div>
              ),
            )}
          </div>
        </Ink>
      ),
    },

    {
      id: 'metrics',
      content: (
        <Light>
          <Eyebrow>Метрики</Eyebrow>
          <Title>Считаем четыре вещи — не «вайб»</Title>
          <div className="mt-12 grid flex-1 grid-cols-2 gap-x-16 gap-y-10">
            {[
              ['Часы', 'на проверку до и после'],
              ['Рубрика', 'доля полных комплектов'],
              ['Инциденты', 'споры и ошибки ИИ'],
              ['Понятность', 'фидбек помогает исправить?'],
            ].map(([t, d]) => (
              <div key={t} className="border-t pt-5" style={{ borderColor: 'rgb(16 72 98 / 0.2)' }}>
                <p className="font-display text-4xl font-semibold">{t}</p>
                <p className="mt-3 text-2xl" style={{ color: mute }}>
                  {d}
                </p>
              </div>
            ))}
          </div>
        </Light>
      ),
    },

    {
      id: 'society',
      content: (
        <Light>
          <Eyebrow>Общество ИИ</Eyebrow>
          <Title>Что делаем сами</Title>
          <Lines
            items={[
              'Раз в месяц — разбор живого кейса',
              'Один-два пилота с кафедрами',
              'Общий шаблон: как указывать ИИ в работе',
            ]}
          />
        </Light>
      ),
    },

    {
      id: 'risks',
      content: (
        <Ink>
          <Eyebrow light>Риски</Eyebrow>
          <ul className="mt-10 space-y-6">
            {[
              'Галлюцинация выглядит как факт',
              'Работы уезжают в чужое облако',
              'Модель хуже помогает части аудитории',
              'Человек разучивается думать без подсказки',
              'Сервис сменил тариф — контур лёг',
            ].map((item) => (
              <li key={item} className="max-w-[28ch] text-3xl font-medium text-white/90">
                {item}
              </li>
            ))}
          </ul>
        </Ink>
      ),
    },

    {
      id: 'takeaways',
      content: (
        <Light>
          <Eyebrow>На вынос</Eyebrow>
          <div className="mt-8 space-y-8">
            {[
              'AlphaFold и GNoME — про скорость. Истина — про опыт.',
              'A-Lab: 36 из 57 за 17 дней. Глаз человека всё равно нужен.',
              'В учёбе ИИ пишет черновик. Оценку ставите вы.',
              'Правила курса важнее детектора.',
              'В Горном — с малого: одна боль, одна группа, четыре недели.',
            ].map((line, i) => (
              <p key={line} className="flex gap-5 text-3xl leading-snug font-medium" style={{ color: mute }}>
                <span className="font-mono text-xl" style={{ color: ink }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-[#102536]">{line}</span>
              </p>
            ))}
          </div>
        </Light>
      ),
    },

    {
      id: 'questions',
      content: (
        <Light>
          <Eyebrow>В зал</Eyebrow>
          <Title>Три вопроса</Title>
          <div className="mt-12 space-y-10">
            {[
              'Какой результат лаборатории нельзя брать от модели без повторного опыта?',
              'Какое задание на курсе сейчас легче всего сдать через ChatGPT?',
              'Какую одну цифру примете за успех пилота?',
            ].map((q, i) => (
              <p key={q} className="max-w-[30ch] text-3xl leading-snug font-medium">
                <span className="font-mono text-xl" style={{ color: ink }}>
                  {String(i + 1).padStart(2, '0')}{' '}
                </span>
                {q}
              </p>
            ))}
          </div>
        </Light>
      ),
    },

    {
      id: 'sources',
      content: (
        <Light>
          <Eyebrow>Источники</Eyebrow>
          <Title>Откуда цифры</Title>
          <Lines
            items={[
              'AlphaFold / AF3 — Nature',
              'A-Lab — Nature, 2023',
              'SAMPLE — Nature Chem. Eng., 2024',
              'GNoME + Materials Project',
            ]}
          />
        </Light>
      ),
    },

    {
      id: 'closing',
      content: (
        <Bleed src="/ai4/ai4-hero.jpg" align="center">
          <Eyebrow light>Спасибо</Eyebrow>
          <p className="font-display mt-4 max-w-[18ch] text-5xl leading-[1.08] font-semibold tracking-[-0.03em]">
            Скорость без проверки — риск.
            <br />
            Проверка без инструментов — отставание.
          </p>
          <p className="mt-12 text-2xl text-white/80">Савельев Дмитрий Сергеевич</p>
          <p className="mt-2 max-w-[28ch] text-xl text-white/65">
            Научный руководитель студенческого общества исследования искусственного интеллекта
          </p>
        </Bleed>
      ),
    },
  ],
}
