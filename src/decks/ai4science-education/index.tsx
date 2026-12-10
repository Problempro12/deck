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
            Специализированные модели, научные пайплайны и интеллектуальные инструменты образования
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
      className="relative flex h-full flex-col overflow-hidden px-10 py-7 pr-24 text-[#102536] sm:px-12 sm:py-8 sm:pr-28"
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
    <h1 className="font-display mt-1 max-w-5xl text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
      {children}
    </h1>
  )
}

function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="mt-2 max-w-4xl text-xl leading-snug" style={{ color: muted }}>
      {children}
    </p>
  )
}

function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border px-5 py-4 ${className}`}
      style={{ background: card, borderColor: line }}
    >
      {children}
    </div>
  )
}

function Rows({ items }: { items: { n?: string; title: string; text: string }[] }) {
  return (
    <ol className="mt-4 flex min-h-0 flex-1 flex-col gap-2.5">
      {items.map((item, i) => (
        <li
          key={item.title}
          className="grid flex-1 grid-cols-[3.2rem_14rem_1fr] items-center gap-4 rounded-2xl border px-5"
          style={{ background: card, borderColor: line }}
        >
          <span className="font-mono text-lg" style={{ color: ink }}>
            {item.n ?? String(i + 1).padStart(2, '0')}
          </span>
          <span className="font-display text-2xl leading-tight font-medium">{item.title}</span>
          <span className="text-xl leading-snug" style={{ color: muted }}>
            {item.text}
          </span>
        </li>
      ))}
    </ol>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 flex min-h-0 flex-1 flex-col gap-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="flex flex-1 items-center rounded-2xl border px-5 text-xl leading-snug"
          style={{ background: card, borderColor: line, color: muted }}
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

function SectionBreak({
  kicker,
  title,
  text,
  src,
  alt,
}: {
  kicker: string
  title: string
  text: string
  src: string
  alt: string
}) {
  return (
    <Frame>
      <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] gap-6">
        <div className="flex min-h-0 flex-col justify-center">
          <Kicker>{kicker}</Kicker>
          <H>{title}</H>
          <Lead>{text}</Lead>
        </div>
        <Shot src={src} alt={alt} className="h-full min-h-0" />
      </div>
    </Frame>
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
    {
      id: 'title',
      content: <GornyTitleSlide />,
    },
    {
      id: 'agenda',
      content: (
        <Frame>
          <Kicker>01 · рамка лекции</Kicker>
          <H>Маршрут на 70–75 минут</H>
          <Lead>Два связанных контура: научное знание и образовательная практика.</Lead>
          <Rows
            items={[
              { title: 'Контекст', text: 'Почему AI4Science и AI4Education стали отдельными направлениями.' },
              { title: 'AI4Science', text: 'Специализированные модели, пайплайны, гипотезы, лаборатории.' },
              { title: 'AI4Education', text: 'Педдизайн, учебный процесс, обратная связь, роль преподавателя.' },
              { title: 'Практика вуза', text: 'Что можно пилотировать осторожно и измеримо.' },
              { title: 'Итог', text: 'Принципы качества, риски и открытые вопросы.' },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'why-now',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] gap-6">
            <div className="flex min-h-0 flex-col">
              <Kicker>02 · зачем сейчас</Kicker>
              <H>От общего ИИ к предметным системам</H>
              <Lead>
                Универсальные модели полезны, но наука и образование требуют доказуемости, контроля и
                предметной точности.
              </Lead>
              <Bullets
                items={[
                  'Растёт объём данных быстрее, чем возможности ручной обработки.',
                  'Нужны воспроизводимые процедуры, а не разовые «удачные ответы».',
                  'В университете ИИ затрагивает и исследование, и подготовку кадров.',
                ]}
              />
            </div>
            <Shot src="/ai4/ai4-hero.jpg" alt="Научная лаборатория и нейросеть" className="h-full min-h-0" />
          </div>
        </Frame>
      ),
    },
    {
      id: 'two-fields',
      content: (
        <Frame>
          <Kicker>03 · карта поля</Kicker>
          <H>Два контура одной инфраструктуры</H>
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-2 gap-4">
            <Card className="flex flex-col justify-between">
              <div>
                <p className="font-mono text-sm" style={{ color: ink }}>
                  AI4Science
                </p>
                <p className="font-display mt-2 text-3xl font-medium">Наука</p>
                <p className="mt-3 text-xl leading-snug" style={{ color: muted }}>
                  Ускорить цикл «данные → гипотеза → проверка → знание» без потери научной строгости.
                </p>
              </div>
              <p className="mt-6 font-mono text-sm" style={{ color: ink }}>
                критерий — воспроизводимость
              </p>
            </Card>
            <Card className="flex flex-col justify-between">
              <div>
                <p className="font-mono text-sm" style={{ color: ink }}>
                  AI4Education
                </p>
                <p className="font-display mt-2 text-3xl font-medium">Образование</p>
                <p className="mt-3 text-xl leading-snug" style={{ color: muted }}>
                  Поддержать проектирование обучения, сопровождение студента и осмысленную обратную связь.
                </p>
              </div>
              <p className="mt-6 font-mono text-sm" style={{ color: ink }}>
                критерий — педагогический результат
              </p>
            </Card>
          </div>
        </Frame>
      ),
    },
    {
      id: 'science-break',
      content: (
        <SectionBreak
          kicker="Часть I"
          title="AI4Science"
          text="Специализированные модели, научные пайплайны, системы гипотез и интеллектуальные лаборатории."
          src="/ai4/ai4-foundation.jpg"
          alt="Специализированная научная модель"
        />
      ),
    },
    {
      id: 'foundation-models',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] gap-6">
            <div className="flex min-h-0 flex-col">
              <Kicker>04 · специализированные БФМ</Kicker>
              <H>Не «общий чат», а модель под домен</H>
              <Bullets
                items={[
                  'Обучены или донастроены на научных корпусах: тексты, спектры, структуры, симуляции.',
                  'Понимают форматы дисциплины: уравнения, протоколы, единицы измерения, ограничения.',
                  'Дают основу для поиска, суммаризации литературы и генерации рабочих гипотез.',
                  'Требуют оценки на предметных бенчмарках, а не только на бытовых тестах.',
                ]}
              />
            </div>
            <Shot
              src="/ai4/ai4-foundation.jpg"
              alt="Слои научной foundation-модели"
              className="h-full min-h-0"
            />
          </div>
        </Frame>
      ),
    },
    {
      id: 'fm-types',
      content: (
        <Frame>
          <Kicker>05 · типы научных моделей</Kicker>
          <H>Где специализация уже заметна</H>
          <Rows
            items={[
              { title: 'Язык науки', text: 'Модели под статьи, патенты, протоколы и техническую документацию.' },
              { title: 'Молекулы', text: 'Представление структур, свойств и кандидатов для дальнейшей проверки.' },
              { title: 'Материалы', text: 'Связь состава, условий синтеза и целевых характеристик.' },
              { title: 'Климат / Earth', text: 'Работа с пространственно-временными рядами и моделями процессов.' },
              { title: 'Мультимодальность', text: 'Текст + графики + изображения эксперимента в одном контуре.' },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'pipelines',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[0.95fr_1.05fr] gap-6">
            <Shot src="/ai4/ai4-pipeline.jpg" alt="Научный ИИ-пайплайн" className="h-full min-h-0" />
            <div className="flex min-h-0 flex-col">
              <Kicker>06 · научные пайплайны</Kicker>
              <H>ИИ как этап процесса, не как оракул</H>
              <Bullets
                items={[
                  'Пайплайн задаёт порядок: сбор данных → предобработка → вывод модели → валидация.',
                  'Каждый шаг логируется: версия данных, параметры, человек-ответственный.',
                  'Результат модели — вход для эксперимента или рецензии, а не финальная истина.',
                  'Так снижается риск «красивого, но непроверяемого» ответа.',
                ]}
              />
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'pipeline-stages',
      content: (
        <Frame>
          <Kicker>07 · стадии пайплайна</Kicker>
          <H>Минимальный рабочий контур</H>
          <Rows
            items={[
              { n: '01', title: 'Данные', text: 'Источники, права, качество разметки, происхождение датасета.' },
              { n: '02', title: 'Модель', text: 'Выбор, дообучение, ограничения применимости.' },
              { n: '03', title: 'Проверка', text: 'Метрики, контрольные выборки, сравнение с базовой линией.' },
              { n: '04', title: 'Эксперимент', text: 'Лабораторная или полевая валидация ключевых выводов.' },
              { n: '05', title: 'Фиксация', text: 'Артефакты, отчётность, возможность повторить результат.' },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'hypothesis',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] gap-6">
            <div className="flex min-h-0 flex-col">
              <Kicker>08 · гипотезы</Kicker>
              <H>Генерация и проверка — разные обязанности</H>
              <Bullets
                items={[
                  'Генерация: расширение пространства идей, аналогии между доменами, черновики механизмов.',
                  'Проверка: статистика, контрольные эксперименты, слепые тесты, независимый повтор.',
                  'Система должна разделять «предположение» и «подтверждённый результат».',
                  'Хороший инструмент повышает скорость итераций, не отменяет метод.',
                ]}
              />
            </div>
            <Shot
              src="/ai4/ai4-hypothesis.jpg"
              alt="Генерация и проверка научных гипотез"
              className="h-full min-h-0"
            />
          </div>
        </Frame>
      ),
    },
    {
      id: 'hypothesis-loop',
      content: (
        <Frame>
          <Kicker>09 · цикл гипотезы</Kicker>
          <H>Как выглядит дисциплинированный контур</H>
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-4 gap-3">
            {[
              ['Формулировка', 'Ясное утверждение, которое можно опровергнуть.'],
              ['Предсказание', 'Что должно наблюдаться, если гипотеза верна.'],
              ['Тест', 'Данные, симуляция или лабораторная процедура.'],
              ['Решение', 'Подтверждение, уточнение или отказ от гипотезы.'],
            ].map(([title, text]) => (
              <Card key={title} className="flex flex-col justify-between">
                <p className="font-display text-2xl font-medium">{title}</p>
                <p className="mt-4 text-lg leading-snug" style={{ color: muted }}>
                  {text}
                </p>
              </Card>
            ))}
          </div>
        </Frame>
      ),
    },
    {
      id: 'smart-labs',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[0.95fr_1.05fr] gap-6">
            <Shot src="/ai4/ai4-lab.jpg" alt="Интеллектуальная лаборатория" className="h-full min-h-0" />
            <div className="flex min-h-0 flex-col">
              <Kicker>10 · интеллектуальные лаборатории</Kicker>
              <H>Автоматизация экспериментального контура</H>
              <Bullets
                items={[
                  'Планирование серий опытов с учётом ограничений оборудования и бюджета.',
                  'Сбор телеметрии приборов и раннее обнаружение аномалий.',
                  'Рекомендации следующего шага на основе накопленных результатов.',
                  'Человек задаёт цель и границы безопасности; машина ускоряет рутину.',
                ]}
              />
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'lab-roles',
      content: (
        <Frame>
          <Kicker>11 · роли в умной лаборатории</Kicker>
          <H>Кто за что отвечает</H>
          <Rows
            items={[
              { title: 'Исследователь', text: 'Вопрос, этика, интерпретация, решение о публикации.' },
              { title: 'Инженер данных', text: 'Качество потоков, версии, доступ и целостность.' },
              { title: 'Модель / агент', text: 'Предложения, мониторинг, оптимизация расписания опытов.' },
              { title: 'Оборудование', text: 'Исполнение протокола в физических границах безопасности.' },
              { title: 'Аудит', text: 'След решений: почему выбран именно этот следующий шаг.' },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'science-quality',
      content: (
        <Frame>
          <Kicker>12 · качество науки</Kicker>
          <H>Где ИИ усиливает, а где ломает доверие</H>
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-2 gap-4">
            <Card>
              <p className="font-display text-3xl font-medium">Усиливает</p>
              <ul className="mt-4 space-y-3 text-xl leading-snug" style={{ color: muted }}>
                <li>Поиск по огромным корпусам литературы</li>
                <li>Черновая обработка сигналов и изображений</li>
                <li>Планирование дорогих экспериментов</li>
                <li>Документирование повторяемых шагов</li>
              </ul>
            </Card>
            <Card>
              <p className="font-display text-3xl font-medium">Ломает</p>
              <ul className="mt-4 space-y-3 text-xl leading-snug" style={{ color: muted }}>
                <li>Галлюцинации, выданные за факт</li>
                <li>Утечка или контаминация данных</li>
                <li>Скрытая невоспроизводимость</li>
                <li>Подмена экспертизы «уверенным тоном»</li>
              </ul>
            </Card>
          </div>
        </Frame>
      ),
    },
    {
      id: 'science-principles',
      content: (
        <Frame>
          <Kicker>13 · принципы AI4Science</Kicker>
          <H>Правила, без которых внедрение опасно</H>
          <Rows
            items={[
              { title: 'Прозрачность', text: 'Видно, на каких данных и при каких допущениях получен вывод.' },
              { title: 'Проверка', text: 'Ключевой результат проходит независимую валидацию.' },
              { title: 'Ответственность', text: 'Есть именной владелец решения, не «сказала модель».' },
              { title: 'Безопасность', text: 'Ограничения на опасные рекомендации и доступ к системам.' },
              { title: 'Открытость', text: 'Там, где возможно — код, данные и протоколы для повторения.' },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'bridge',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] gap-6">
            <div className="flex min-h-0 flex-col justify-center">
              <Kicker>14 · мост</Kicker>
              <H>От лаборатории к аудитории</H>
              <Lead>
                Те же идеи — пайплайны, обратная связь, контроль качества — переносятся в проектирование
                обучения. Но цель меняется: не новое знание о природе, а устойчивый учебный результат.
              </Lead>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <Card>
                  <p className="font-mono text-sm" style={{ color: ink }}>
                    наука
                  </p>
                  <p className="mt-2 text-xl font-medium">истина через проверку</p>
                </Card>
                <Card>
                  <p className="font-mono text-sm" style={{ color: ink }}>
                    образование
                  </p>
                  <p className="mt-2 text-xl font-medium">компетенция через практику</p>
                </Card>
              </div>
            </div>
            <Shot src="/ai4/ai4-education.jpg" alt="ИИ в университетском образовании" className="h-full min-h-0" />
          </div>
        </Frame>
      ),
    },
    {
      id: 'edu-break',
      content: (
        <SectionBreak
          kicker="Часть II"
          title="AI4Education"
          text="Автоматизация педагогического дизайна, сопровождение учебного процесса и системы обратной связи."
          src="/ai4/ai4-peddesign.jpg"
          alt="Педагогический дизайн с поддержкой ИИ"
        />
      ),
    },
    {
      id: 'ped-design',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] gap-6">
            <div className="flex min-h-0 flex-col">
              <Kicker>15 · педагогический дизайн</Kicker>
              <H>ИИ как помощник архитектора курса</H>
              <Bullets
                items={[
                  'Черновики целей, модулей, заданий и рубрик по заданной программе.',
                  'Согласование сложности с уровнем группы и доступным временем.',
                  'Вариации материалов: базовая траектория, углубление, поддержка отстающих.',
                  'Преподаватель утверждает структуру; модель не «ведёт» дисциплину сама.',
                ]}
              />
            </div>
            <Shot
              src="/ai4/ai4-peddesign.jpg"
              alt="Сборка учебной программы"
              className="h-full min-h-0"
            />
          </div>
        </Frame>
      ),
    },
    {
      id: 'ped-steps',
      content: (
        <Frame>
          <Kicker>16 · контур проектирования</Kicker>
          <H>От цели к занятию</H>
          <Rows
            items={[
              { n: '01', title: 'Исходы', text: 'Что студент должен уметь демонстрировать к концу модуля.' },
              { n: '02', title: 'Доказательства', text: 'Какие работы и тесты это подтверждают.' },
              { n: '03', title: 'Активности', text: 'Как устроены занятия, практика и самостоятельная работа.' },
              { n: '04', title: 'Ресурсы', text: 'Тексты, симуляции, датасеты, лабораторные стенды.' },
              { n: '05', title: 'Итерация', text: 'После потока — правка дизайна на основе данных.' },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'process',
      content: (
        <Frame>
          <Kicker>17 · учебный процесс</Kicker>
          <H>Сопровождение, а не подмена преподавания</H>
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-3 gap-4">
            {[
              ['До занятия', 'Подготовка материалов, диагностика входа, напоминания о пререквизитах.'],
              ['Во время', 'Адаптивные подсказки, разбор типовых ошибок, темп группы.'],
              ['После', 'Сводка трудностей, персональные рекомендации, план догонки.'],
            ].map(([title, text]) => (
              <Card key={title} className="flex flex-col">
                <p className="font-display text-3xl font-medium">{title}</p>
                <p className="mt-4 text-xl leading-snug" style={{ color: muted }}>
                  {text}
                </p>
              </Card>
            ))}
          </div>
        </Frame>
      ),
    },
    {
      id: 'feedback',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[0.95fr_1.05fr] gap-6">
            <Shot src="/ai4/ai4-feedback.jpg" alt="Контур образовательной обратной связи" className="h-full min-h-0" />
            <div className="flex min-h-0 flex-col">
              <Kicker>18 · обратная связь</Kicker>
              <H>Быстрая, конкретная, педагогически осмысленная</H>
              <Bullets
                items={[
                  'Черновой разбор работ по рубрике: структура, аргументы, оформление, ошибки.',
                  'Подсветка пробелов до итоговой аттестации, пока ещё можно исправить.',
                  'Агрегация по группе: где «застрял» весь поток, а где единичные случаи.',
                  'Финальная оценка и учебный вердикт остаются за человеком.',
                ]}
              />
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'feedback-quality',
      content: (
        <Frame>
          <Kicker>19 · качество фидбека</Kicker>
          <H>Чем полезный отзыв отличается от шума</H>
          <Rows
            items={[
              { title: 'Привязка к критериям', text: 'Комментарий ссылается на рубрику, а не на общее «хорошо».' },
              { title: 'Действие', text: 'Студенту понятно, что исправить в следующей итерации.' },
              { title: 'Тон', text: 'Поддержка обучения, без унижения и без ложной похвалы.' },
              { title: 'Достоверность', text: 'Модель не выдумывает факты и не «ставит» несуществующие ошибки.' },
              { title: 'Эскалация', text: 'Спорные случаи уходят преподавателю, а не закрываются автоматически.' },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'teacher-role',
      content: (
        <Frame>
          <Kicker>20 · роль преподавателя</Kicker>
          <H>Экспертиза смещается, но не исчезает</H>
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-2 gap-4">
            <Card>
              <p className="font-display text-3xl font-medium">Меньше рутины</p>
              <ul className="mt-4 space-y-3 text-xl leading-snug" style={{ color: muted }}>
                <li>Черновики заданий и вариантов</li>
                <li>Первичный скрининг однотипных ошибок</li>
                <li>Сбор статистики по модулю</li>
              </ul>
            </Card>
            <Card>
              <p className="font-display text-3xl font-medium">Больше смысла</p>
              <ul className="mt-4 space-y-3 text-xl leading-snug" style={{ color: muted }}>
                <li>Постановка целей и стандартов</li>
                <li>Сложные кейсы и наставничество</li>
                <li>Этика, мотивация, академическая культура</li>
              </ul>
            </Card>
          </div>
        </Frame>
      ),
    },
    {
      id: 'integrity',
      content: (
        <Frame>
          <Kicker>21 · академическая честность</Kicker>
          <H>ИИ в учёбе: правила до инструментов</H>
          <Bullets
            items={[
              'Прозрачная политика курса: где ИИ разрешён, где запрещён, как указывать использование.',
              'Задания, которые проверяют мышление: защита, процесс, данные, устный разбор.',
              'Обучение грамотному использованию сильнее тотального запрета «в никуда».',
              'Риск плагиата и фабрикации требует новых форм контроля, а не только детекторов.',
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'edu-risks',
      content: (
        <Frame>
          <Kicker>22 · риски AI4Education</Kicker>
          <H>На что смотреть до масштабирования</H>
          <Rows
            items={[
              { title: 'Смещение', text: 'Модель может систематически хуже помогать отдельным группам.' },
              { title: 'Приватность', text: 'Работы и персональные данные нельзя «скармливать» бесконтрольно.' },
              { title: 'Зависимость', text: 'Студент теряет навык самостоятельно формулировать и проверять.' },
              { title: 'Иллюзия прогресса', text: 'Метрики кликов ≠ освоение компетенции.' },
              { title: 'Поставщик', text: 'Закрытый сервис меняет условия — вузу нужен план устойчивости.' },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'university',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] gap-6">
            <div className="flex min-h-0 flex-col">
              <Kicker>23 · практика вуза</Kicker>
              <H>Что разумно пилотировать</H>
              <Bullets
                items={[
                  'Помощник по литературе и структурированию обзора для НИРС.',
                  'Генератор черновиков лабораторных инструкций с ручной правкой.',
                  'Контур обратной связи по типовым письменным заданиям.',
                  'Семинары цифровой гигиены: промпт, проверка фактов, цитирование.',
                ]}
              />
            </div>
            <Shot src="/ai4/ai4-hero.jpg" alt="Университетский контур ИИ" className="h-full min-h-0" />
          </div>
        </Frame>
      ),
    },
    {
      id: 'pilot-plan',
      content: (
        <Frame>
          <Kicker>24 · как запускать пилот</Kicker>
          <H>Малый цикл вместо «цифровой революции»</H>
          <Rows
            items={[
              { n: '01', title: 'Цель', text: 'Одна измеримая боль: время проверки, качество черновиков, отсев ошибок.' },
              { n: '02', title: 'Контур', text: 'Один курс, одна группа, понятные правила использования.' },
              { n: '03', title: 'Метрики', text: 'До / после: время, качество, удовлетворённость, инциденты.' },
              { n: '04', title: 'Решение', text: 'Масштабировать, переработать или закрыть без потери лица.' },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'society',
      content: (
        <Frame>
          <Kicker>25 · студенческое общество</Kicker>
          <H>Роль сообщества исследователей ИИ</H>
          <Lead>
            Общество — площадка, где наука и образование встречаются в учебной практике университета.
          </Lead>
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-3 gap-4">
            {[
              ['Разборы', 'Разбирать кейсы AI4Science и AI4Education на семинарах.'],
              ['Пилоты', 'Собирать безопасные эксперименты с преподавателями кафедр.'],
              ['Культура', 'Формировать норму: проверяй, документируй, отвечай за вывод.'],
            ].map(([title, text]) => (
              <Card key={title} className="flex flex-col justify-between">
                <p className="font-display text-3xl font-medium">{title}</p>
                <p className="mt-4 text-xl leading-snug" style={{ color: muted }}>
                  {text}
                </p>
              </Card>
            ))}
          </div>
        </Frame>
      ),
    },
    {
      id: 'checklist',
      content: (
        <Frame>
          <Kicker>26 · рабочий чек-лист</Kicker>
          <H>Перед тем как «включить ИИ» в процесс</H>
          <Bullets
            items={[
              'Сформулирована цель и критерий успеха.',
              'Определены данные, доступы и границы конфиденциальности.',
              'Есть человек-владелец результата.',
              'Прописана процедура проверки спорных выводов.',
              'Студентам и сотрудникам понятны правила использования.',
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'conclusions',
      content: (
        <Frame>
          <Kicker>27 · выводы</Kicker>
          <H>Что унести с лекции</H>
          <Rows
            items={[
              { title: 'Специализация', text: 'Науке и образованию нужны предметные системы, не только общий чат.' },
              { title: 'Пайплайны', text: 'Ценность в управляемом процессе: данные, модель, проверка, фиксация.' },
              { title: 'Гипотезы', text: 'Генерация идей отделена от их экспериментального подтверждения.' },
              { title: 'Педдизайн', text: 'ИИ ускоряет проектирование курса, но стандарт задаёт преподаватель.' },
              { title: 'Обратная связь', text: 'Быстрый фидбек полезен, если он точен, этичен и подконтролен.' },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'takeaways',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] gap-6">
            <div className="flex min-h-0 flex-col">
              <Kicker>28 · формула</Kicker>
              <H>Коротко</H>
              <Card className="mt-4 flex-1">
                <p className="text-2xl leading-relaxed" style={{ color: muted }}>
                  ИИ в университете работает тогда, когда усиливает метод: ускоряет рутину, сохраняет
                  проверку и оставляет ответственность за человеком.
                </p>
                <p className="mt-8 font-display text-3xl font-medium" style={{ color: ink }}>
                  Скорость без строгости — риск. Строгость без инструментов — отставание.
                </p>
              </Card>
            </div>
            <Shot src="/ai4/ai4-lab.jpg" alt="Совместная работа человека и ИИ" className="h-full min-h-0" />
          </div>
        </Frame>
      ),
    },
    {
      id: 'questions',
      content: (
        <Frame>
          <div className="flex h-full flex-col justify-between">
            <div>
              <Kicker>29 · дискуссия</Kicker>
              <H>Вопросы и обсуждение</H>
              <Lead>Готов разобрать кейсы вашей кафедры, ограничения пилотов и спорные места политики ИИ.</Lead>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[
                ['Наука', 'Где проверка обязательна всегда?'],
                ['Обучение', 'Какие задания нельзя отдавать модели?'],
                ['Управление', 'Как измерять пользу пилота за семестр?'],
              ].map(([title, text]) => (
                <Card key={title}>
                  <p className="font-mono text-sm" style={{ color: ink }}>
                    {title}
                  </p>
                  <p className="mt-3 text-xl font-medium">{text}</p>
                </Card>
              ))}
            </div>
            <p className="text-lg" style={{ color: muted }}>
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
          <Kicker>30 · ориентиры</Kicker>
          <H>Направления для дальнейшего чтения</H>
          <Rows
            items={[
              { title: 'AI for Science', text: 'Обзоры научных foundation models и лабораторной автоматизации.' },
              { title: 'MLOps / SciOps', text: 'Практики воспроизводимых пайплайнов и версионирования экспериментов.' },
              { title: 'Learning design', text: 'Обратный дизайн курса, рубрики, доказательная педагогика.' },
              { title: 'EdTech ethics', text: 'Приватность, fairness, академическая честность в эпоху генеративных моделей.' },
              { title: 'Политика вуза', text: 'Локальные регламенты использования ИИ в учебной и научной работе.' },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'closing',
      content: (
        <Frame>
          <div className="flex h-full flex-col justify-between">
            <div>
              <Kicker>31 · завершение</Kicker>
              <H>Спасибо за внимание</H>
              <Lead>
                AI4Science и AI4Education — не мода, а инфраструктура университета: модели, процессы и
                культура проверки.
              </Lead>
            </div>
            <div className="grid grid-cols-[1.2fr_0.8fr] gap-6">
              <Card>
                <p className="text-2xl font-medium">Савельев Дмитрий Сергеевич</p>
                <p className="mt-2 text-xl" style={{ color: muted }}>
                  Научный руководитель студенческого общества исследования искусственного интеллекта
                </p>
                <p className="mt-4 font-mono text-sm" style={{ color: ink }}>
                  Санкт-Петербургский горный университет императрицы Екатерины II
                </p>
              </Card>
              <Shot src="/ai4/ai4-feedback.jpg" alt="Завершение лекции" className="min-h-[12rem]" />
            </div>
          </div>
        </Frame>
      ),
    },
  ],
}
