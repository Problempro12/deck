import type { ReactNode } from 'react'
import type { DeckDefinition } from '../../types'

const ink = '#104862'
const paper = '#f4f7fa'
const muted = '#3d5363'
const card = '#ffffff'
const line = 'rgb(16 72 98 / 0.14)'

function Shot({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <figure
      className={`relative overflow-hidden rounded-[1.75rem] border ${className}`}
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

function GornyMark() {
  return (
    <img
      src="/gorny/logo.png"
      alt=""
      className="pointer-events-none absolute top-4 right-5 z-20 h-14 w-auto object-contain sm:top-5 sm:right-6 sm:h-16"
    />
  )
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative flex h-full flex-col overflow-hidden px-11 py-8 pr-24 text-[#102536] sm:px-14 sm:py-9 sm:pr-28"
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
    <p className="font-mono text-base tracking-wide" style={{ color: ink }}>
      {children}
    </p>
  )
}

/** Заголовок-утверждение: крупно, одна мысль */
function H({ children }: { children: ReactNode }) {
  return (
    <h1 className="font-display mt-2 max-w-5xl text-5xl leading-[1.08] font-semibold tracking-tight">
      {children}
    </h1>
  )
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 flex min-h-0 flex-1 flex-col gap-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex flex-1 items-center rounded-2xl border px-6 text-2xl leading-snug font-medium"
          style={{ background: card, borderColor: line, color: '#243746' }}
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div
      className="flex flex-1 flex-col justify-center rounded-2xl border px-6 py-5"
      style={{ background: card, borderColor: line }}
    >
      <p className="font-display text-5xl leading-none font-semibold" style={{ color: ink }}>
        {value}
      </p>
      <p className="mt-4 text-2xl leading-snug" style={{ color: muted }}>
        {label}
      </p>
    </div>
  )
}

function QuoteSlide({ kicker, line: quote }: { kicker: string; line: string }) {
  return (
    <Frame>
      <Kicker>{kicker}</Kicker>
      <p className="font-display mt-10 max-w-4xl text-5xl leading-[1.12] font-semibold tracking-tight">
        {quote}
      </p>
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
    { id: 'title', content: <GornyTitleSlide /> },

    {
      id: 'agenda',
      content: (
        <Frame>
          <Kicker>70–75 минут</Kicker>
          <H>Сегодня — четыре блока</H>
          <Points
            items={[
              'Наука: модели, которые уже дают цифры',
              'Лаборатории, где робот и ИИ работают вместе',
              'Учёба: где ИИ экономит часы преподавателя',
              'Что можно запустить в Горном за один семестр',
            ]}
          />
        </Frame>
      ),
    },

    {
      id: 'not-chatgpt',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.15fr_0.85fr] gap-8">
            <div className="flex min-h-0 flex-col">
              <Kicker>С чего начнём</Kicker>
              <H>Обычный чат для науки и учёбы слаб</H>
              <Points
                items={[
                  'Путает формулы, единицы и ссылки',
                  'Звучит уверенно — даже когда врёт',
                  'Не оставляет следа: нельзя повторить результат',
                ]}
              />
            </div>
            <Shot src="/ai4/ai4-hero.jpg" alt="" className="h-full min-h-0" />
          </div>
        </Frame>
      ),
    },

    {
      id: 'two-names',
      content: (
        <Frame>
          <Kicker>Два названия — одна идея</Kicker>
          <H>ИИ внутри метода, а не вместо метода</H>
          <div className="mt-8 grid min-h-0 flex-1 grid-cols-2 gap-5">
            <div
              className="flex flex-col justify-between rounded-2xl border px-7 py-6"
              style={{ background: card, borderColor: line }}
            >
              <p className="font-mono text-lg" style={{ color: ink }}>
                AI4Science
              </p>
              <p className="mt-6 font-display text-4xl leading-tight font-semibold">
                Ускорить проверку гипотез
              </p>
              <p className="mt-6 text-2xl leading-snug" style={{ color: muted }}>
                Модель предлагает. Эксперимент решает.
              </p>
            </div>
            <div
              className="flex flex-col justify-between rounded-2xl border px-7 py-6"
              style={{ background: card, borderColor: line }}
            >
              <p className="font-mono text-lg" style={{ color: ink }}>
                AI4Education
              </p>
              <p className="mt-6 font-display text-4xl leading-tight font-semibold">
                Ускорить подготовку курса
              </p>
              <p className="mt-6 text-2xl leading-snug" style={{ color: muted }}>
                Модель черновит. Преподаватель утверждает.
              </p>
            </div>
          </div>
        </Frame>
      ),
    },

    {
      id: 'part1',
      content: <QuoteSlide kicker="Часть I" line="AI4Science: от предсказания к веществу" />,
    },

    {
      id: 'alphafold',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.1fr_0.9fr] gap-8">
            <div className="flex min-h-0 flex-col">
              <Kicker>Биология</Kicker>
              <H>AlphaFold изменил структурную биологию</H>
              <Points
                items={[
                  'Считает 3D-форму белка за минуты, не годы',
                  'AlphaFold 3 берёт и комплексы молекул',
                  'Спорные случаи всё равно проверяют в лаборатории',
                ]}
              />
            </div>
            <Shot src="/ai4/ai4-foundation.jpg" alt="" className="h-full min-h-0" />
          </div>
        </Frame>
      ),
    },

    {
      id: 'gnome',
      content: (
        <Frame>
          <Kicker>Материалы</Kicker>
          <H>GNoME нашёл сотни тысяч кристаллов «на бумаге»</H>
          <div className="mt-8 grid min-h-0 flex-1 grid-cols-2 gap-5">
            <Stat value="10⁵+" label="кандидатов структур от модели DeepMind" />
            <Stat value="Шаг 2" label="нужен синтез. Пока не сделали — это ещё не материал" />
          </div>
        </Frame>
      ),
    },

    {
      id: 'gap',
      content: (
        <Frame>
          <Kicker>Главный разрыв</Kicker>
          <H>Считать кандидатов мы умеем быстрее, чем проверять</H>
          <Points
            items={[
              'Модель выдаёт тысячи вариантов за ночь',
              'Лаборатория успевает десятки опытов за недели',
              'ИИ полезен, когда закрывает именно этот разрыв',
            ]}
          />
        </Frame>
      ),
    },

    {
      id: 'alab',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[0.95fr_1.05fr] gap-8">
            <Shot src="/ai4/ai4-lab.jpg" alt="" className="h-full min-h-0" />
            <div className="flex min-h-0 flex-col">
              <Kicker>A-Lab · Berkeley · Nature 2023</Kicker>
              <H>За 17 дней робот получил 36 соединений из 57</H>
              <Points
                items={[
                  'Искал рецепты в статьях',
                  'Считал стабильность, крутил синтез сам',
                  'Потом спорили: автомат иногда путал фазы',
                ]}
              />
            </div>
          </div>
        </Frame>
      ),
    },

    {
      id: 'sample',
      content: (
        <Frame>
          <Kicker>SAMPLE · Nature Chem. Eng. 2024</Kicker>
          <H>Четыре агента искали более стойкие ферменты</H>
          <div className="mt-8 grid min-h-0 flex-1 grid-cols-2 gap-5">
            <Stat value="+12 °C" label="и выше к термостабильности относительно старта" />
            <Stat value="< 2%" label="пространства последовательностей успели обойти" />
          </div>
        </Frame>
      ),
    },

    {
      id: 'lab-human',
      content: (
        <Frame>
          <Kicker>Важно</Kicker>
          <H>Робот ускоряет цикл. Истину подписывает человек</H>
          <Points
            items={[
              'Датчик ошибся — агент учится на мусоре',
              'Спектр «красивый» ≠ соединение верное',
              'Цель опыта и границы безопасности задаём мы',
            ]}
          />
        </Frame>
      ),
    },

    {
      id: 'hypotheses',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.1fr_0.9fr] gap-8">
            <div className="flex min-h-0 flex-col">
              <Kicker>Гипотезы</Kicker>
              <H>Придумать можно пятьдесят. Доказать — единицы</H>
              <Points
                items={[
                  'Модель: варианты и дешёвые проверки',
                  'Мы: контроль, слепой тест, отказ от красивой ошибки',
                  'В отчёте пишем имя, а не «так сказала модель»',
                ]}
              />
            </div>
            <Shot src="/ai4/ai4-hypothesis.jpg" alt="" className="h-full min-h-0" />
          </div>
        </Frame>
      ),
    },

    {
      id: 'science-ask',
      content: (
        <Frame>
          <Kicker>Перед тем как верить</Kicker>
          <H>Пять коротких вопросов к любому выводу</H>
          <Points
            items={[
              'Откуда данные и не утекли ли они в обучение?',
              'Есть ли простая база, которую модель бьёт?',
              'Повторит ли результат другая лаборатория?',
              'Умеет ли система сказать «не знаю»?',
              'Сохранены код, версии и сырые измерения?',
            ]}
          />
        </Frame>
      ),
    },

    {
      id: 'bridge',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.1fr_0.9fr] gap-8">
            <div className="flex min-h-0 flex-col justify-center">
              <Kicker>Мост</Kicker>
              <H>В учёбе та же логика — другая цель</H>
              <Points
                items={[
                  'В науке цель — факт, который можно повторить',
                  'В учёбе цель — навык, который студент защитит',
                  'И там и там черновик модели ≠ финальный вердикт',
                ]}
              />
            </div>
            <Shot src="/ai4/ai4-education.jpg" alt="" className="h-full min-h-0" />
          </div>
        </Frame>
      ),
    },

    {
      id: 'part2',
      content: <QuoteSlide kicker="Часть II" line="AI4Education: меньше рутины, больше смысла" />,
    },

    {
      id: 'teacher-hours',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.1fr_0.9fr] gap-8">
            <div className="flex min-h-0 flex-col">
              <Kicker>Где ИИ реально экономит время</Kicker>
              <H>Черновики и первый разбор — да. Оценку — нет</H>
              <Points
                items={[
                  'Варианты задач одной сложности',
                  'Первые комментарии по рубрике',
                  'Сводка: где «просел» весь поток',
                ]}
              />
            </div>
            <Shot src="/ai4/ai4-peddesign.jpg" alt="" className="h-full min-h-0" />
          </div>
        </Frame>
      ),
    },

    {
      id: 'module-example',
      content: (
        <Frame>
          <Kicker>Пример модуля</Kicker>
          <H>«Анализ данных эксперимента» за пять шагов</H>
          <Points
            items={[
              'Исход: студент объясняет выбор метода',
              'Сдача: ноутбук, отчёт, короткая защита',
              'ИИ: черновик заданий и ловли типовых ошибок',
              'Без ИИ: устный ответ «почему именно так»',
            ]}
          />
        </Frame>
      ),
    },

    {
      id: 'feedback',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[0.9fr_1.1fr] gap-8">
            <Shot src="/ai4/ai4-feedback.jpg" alt="" className="h-full min-h-0" />
            <div className="flex min-h-0 flex-col">
              <Kicker>Обратная связь</Kicker>
              <H>Пишите так, чтобы было что исправить</H>
              <Points
                items={[
                  'Не «хорошо», а критерий и конкретный пробел',
                  'Спорные случаи — только к преподавателю',
                  'Студент заранее знает, где ИИ разрешён',
                ]}
              />
            </div>
          </div>
        </Frame>
      ),
    },

    {
      id: 'honesty',
      content: (
        <Frame>
          <Kicker>Честность</Kicker>
          <H>Политика курса сильнее любого детектора</H>
          <div className="mt-8 grid min-h-0 flex-1 grid-cols-2 gap-5">
            <div
              className="flex flex-col rounded-2xl border px-7 py-6"
              style={{ background: card, borderColor: line }}
            >
              <p className="font-display text-3xl font-semibold">Можно</p>
              <ul className="mt-6 space-y-4 text-2xl leading-snug" style={{ color: muted }}>
                <li>Правка текста и перевод</li>
                <li>Разбор ошибки в коде</li>
                <li>План обзора — с пометкой инструмента</li>
              </ul>
            </div>
            <div
              className="flex flex-col rounded-2xl border px-7 py-6"
              style={{ background: card, borderColor: line }}
            >
              <p className="font-display text-3xl font-semibold">Под контролем</p>
              <ul className="mt-6 space-y-4 text-2xl leading-snug" style={{ color: muted }}>
                <li>Контрольная в аудитории</li>
                <li>Устная защита</li>
                <li>Свои данные и журнал работы</li>
              </ul>
            </div>
          </div>
        </Frame>
      ),
    },

    {
      id: 'gorny',
      content: (
        <Frame>
          <Kicker>Горный · три пилота</Kicker>
          <H>Что реально попробовать в этом семестре</H>
          <Points
            items={[
              'НИРС: ИИ помогает со списком статей — ссылки студент проверяет сам',
              'Лаба: ИИ пишет черновик инструкции — утверждает преподаватель',
              'Отчёты: авторазбор по рубрике — оценку ставит человек',
            ]}
          />
        </Frame>
      ),
    },

    {
      id: 'four-weeks',
      content: (
        <Frame>
          <Kicker>Запуск</Kicker>
          <H>Четыре недели — и решение: оставить или закрыть</H>
          <Points
            items={[
              'Неделя 1: одна боль и правила для группы',
              'Неделя 2: рубрика, доступ, где лежат логи',
              'Неделя 3: прогон на 10–15 работах',
              'Неделя 4: сравнили с ручным разбором — решили',
            ]}
          />
        </Frame>
      ),
    },

    {
      id: 'metrics',
      content: (
        <Frame>
          <Kicker>Как поймём, что пилот сработал</Kicker>
          <H>Считаем четыре вещи — не «вайб»</H>
          <div className="mt-8 grid min-h-0 flex-1 grid-cols-2 gap-5">
            <Stat value="Часы" label="сколько ушло на проверку до и после" />
            <Stat value="Рубрика" label="доля работ с полным комплектом критериев" />
            <Stat value="Инциденты" label="сколько споров про честность и ошибки ИИ" />
            <Stat value="Понятность" label="опрос: фидбек помогает исправить работу?" />
          </div>
        </Frame>
      ),
    },

    {
      id: 'society',
      content: (
        <Frame>
          <Kicker>Студенческое общество</Kicker>
          <H>Наша практическая работа на год</H>
          <Points
            items={[
              'Раз в месяц — разбор живого кейса (A-Lab, политика курса, сбой модели)',
              'Один-два пилота с кафедрами и короткий отчёт',
              'Общий шаблон: как указывать ИИ в студенческой работе',
            ]}
          />
        </Frame>
      ),
    },

    {
      id: 'risks',
      content: (
        <Frame>
          <Kicker>Риски коротко</Kicker>
          <H>Пять мест, где всё ломается</H>
          <Points
            items={[
              'Галлюцинация выглядит как факт',
              'Работы студентов уезжают в чужой облачный сервис',
              'Модель хуже помогает части аудитории',
              'Человек разучивается думать без подсказки',
              'Сервис сменил тариф — и контур лёг',
            ]}
          />
        </Frame>
      ),
    },

    {
      id: 'takeaways',
      content: (
        <Frame>
          <Kicker>На вынос</Kicker>
          <H>Пять фраз, которые стоит запомнить</H>
          <Points
            items={[
              'AlphaFold и GNoME — про скорость. Истина — про опыт.',
              'A-Lab за 17 дней: 36 из 57. И всё равно нужен глаз человека.',
              'В учёбе ИИ пишет черновик. Оценку ставите вы.',
              'Правила курса важнее детектора текста.',
              'В Горном начинаем с малого: одна боль, одна группа, четыре недели.',
            ]}
          />
        </Frame>
      ),
    },

    {
      id: 'questions',
      content: (
        <Frame>
          <Kicker>Обсудим</Kicker>
          <H>Три вопроса в зал</H>
          <Points
            items={[
              'Какой результат вашей лаборатории нельзя брать от модели без повторного опыта?',
              'Какое задание на курсе сейчас легче всего сдать через ChatGPT?',
              'Какую одну цифру примете за успех пилота за семестр?',
            ]}
          />
        </Frame>
      ),
    },

    {
      id: 'sources',
      content: (
        <Frame>
          <Kicker>Откуда цифры</Kicker>
          <H>Куда смотреть дальше</H>
          <Points
            items={[
              'AlphaFold / AlphaFold 3 — Nature',
              'A-Lab, Szymanski et al. — Nature, 2023',
              'SAMPLE — Nature Chemical Engineering, 2024',
              'GNoME + Materials Project',
              'Локальные правила вуза по ИИ в учёбе и науке',
            ]}
          />
        </Frame>
      ),
    },

    {
      id: 'closing',
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.2fr_0.8fr] gap-8">
            <div className="flex min-h-0 flex-col justify-between">
              <div>
                <Kicker>Спасибо</Kicker>
                <H>Скорость без проверки — риск. Проверка без инструментов — отставание.</H>
              </div>
              <div
                className="rounded-2xl border px-7 py-6"
                style={{ background: card, borderColor: line }}
              >
                <p className="text-3xl font-semibold">Савельев Дмитрий Сергеевич</p>
                <p className="mt-3 text-2xl leading-snug" style={{ color: muted }}>
                  Научный руководитель студенческого общества исследования искусственного интеллекта
                </p>
              </div>
            </div>
            <Shot src="/ai4/ai4-lab.jpg" alt="" className="h-full min-h-0" />
          </div>
        </Frame>
      ),
    },
  ],
}
