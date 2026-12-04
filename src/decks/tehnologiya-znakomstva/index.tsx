import type { ReactNode } from 'react'
import type { DeckDefinition } from '../../types'
import { acquaintanceTalk } from './talk'

const ink = '#104862'
const paper = '#f4f7fa'
const muted = '#3d5363'
const card = '#ffffff'
const line = 'rgb(16 72 98 / 0.12)'

function speak(id: keyof typeof acquaintanceTalk) {
  const entry = acquaintanceTalk[id]
  return { noteTitle: entry.noteTitle, notes: entry.notes }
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
      className={`relative overflow-hidden rounded-3xl border ${className}`}
      style={{ borderColor: line, background: '#d9e3ea' }}
    >
      <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      {caption ? (
        <figcaption className="absolute right-3 bottom-3 rounded-full bg-white/90 px-3 py-1 font-mono text-[10px] tracking-wide text-[#104862]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

/** Фирменный титул Горного — как в презентации про Президента, автор Тимкина. */
function GornyTitleSlide() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-white text-[#102536]">
      <div className="flex flex-col items-center px-10 pt-4 text-center">
        <img
          src="/gorny/logo.png"
          alt="Герб Горного университета"
          className="h-24 w-auto object-contain"
        />
        <p className="mt-1.5 text-lg font-medium tracking-wide text-[#104862]">
          Первое высшее техническое учебное заведение России
        </p>
        <p className="mt-0.5 text-2xl font-bold tracking-tight text-[#104862]">
          Санкт-Петербургский горный университет императрицы Екатерины II
        </p>
      </div>

      <div className="grid h-[34%] w-full grid-cols-[24.5%_1fr] overflow-hidden border-y-2 border-[#104862]/20">
        <div className="flex flex-col justify-center bg-[#104862] px-7 text-white">
          <p className="font-mono text-xs tracking-[0.18em] text-[#d8b26a] uppercase">
            Риторика и деловой этикет
          </p>
          <p className="mt-2 text-lg leading-snug font-medium text-white/90">Доклад по дисциплине</p>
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
          <h1 className="text-4xl leading-tight font-bold tracking-tight text-[#104862] sm:text-[2.6rem]">
            Технология знакомства
          </h1>
          <p className="mt-2 max-w-4xl text-xl font-medium text-[#2c4457]">
            Опыт анализа речевого взаимодействия и характеристики самопрезентации
          </p>
          <p className="mt-3 text-xl font-medium text-[#2c4457]">
            Выполнила: Тимкина Мария Ивановна, НТ-26-4
          </p>
          <p className="mt-1 text-lg text-[#3d5363]">Руководитель: доцент Зверев С. Э.</p>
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

function Rows({
  items,
}: {
  items: { n?: string; title: string; text: string }[]
}) {
  return (
    <ol className="mt-4 flex min-h-0 flex-1 flex-col gap-3">
      {items.map((item, i) => (
        <li
          key={item.title}
          className="grid flex-1 grid-cols-[3.2rem_13.5rem_1fr] items-center gap-4 rounded-2xl border px-5"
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

export const acquaintanceDeck: DeckDefinition = {
  slug: 'tehnologiya-znakomstva',
  title: 'Технология знакомства',
  date: '2026-12-04',
  aspect: '16:9',
  theme: 'light-gorny',
  subjectId: 'rhetoric',
  description: 'Риторика и деловой этикет · Тимкина М. И. · НТ-26-4',
  slides: [
    {
      id: 'title',
      ...speak('title'),
      content: <GornyTitleSlide />,
    },
    {
      id: 'plan',
      ...speak('plan'),
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] gap-6">
            <div className="flex min-h-0 flex-col">
              <Kicker>01 · план</Kicker>
              <H>Что разберём</H>
              <Rows
                items={[
                  { title: 'Жанр', text: 'Знакомство как речевая ситуация и три функции.' },
                  { title: 'Формулы', text: 'Нейтральные, официальные и неофициальные.' },
                  { title: 'Этапы', text: 'Контакт → представление → связка → дело.' },
                  { title: 'Самопрезентация', text: 'Гофман, стратегии, практические приёмы.' },
                  { title: 'Разбор', text: 'Диалог с конференции и типичные промахи.' },
                ]}
              />
            </div>
            <Shot
              src="/znakomstvo/meeting.jpg"
              alt="Деловая встреча за столом"
              className="h-full min-h-0"
              caption="деловая встреча"
            />
          </div>
        </Frame>
      ),
    },
    {
      id: 'genre',
      ...speak('genre'),
      content: (
        <Frame>
          <Kicker>02 · речевой жанр</Kicker>
          <H>Не случайный эпизод, а жанр</H>
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-[0.95fr_1.05fr] gap-5">
            <Shot
              src="/znakomstvo/handshake.jpg"
              alt="Рукопожатие при знакомстве"
              className="h-full min-h-0"
              caption="первый контакт"
            />
            <div className="flex min-h-0 flex-col gap-3">
              {[
                ['Контактная', 'Установить первичную связь между незнакомыми людьми'],
                ['Информативная', 'Обменять минимум сведений: имя, роль, организация'],
                ['Этикетная', 'Показать уважение к статусу и обстановке'],
              ].map(([t, d]) => (
                <Card key={t} className="flex min-h-0 flex-1 flex-col justify-center">
                  <p className="font-mono text-sm" style={{ color: ink }}>
                    функция
                  </p>
                  <p className="font-display mt-1 text-3xl leading-tight font-semibold">{t}</p>
                  <p className="mt-2 text-xl leading-snug" style={{ color: muted }}>
                    {d}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'formulas',
      ...speak('formulas'),
      content: (
        <Frame>
          <Kicker>03 · речевые формулы</Kicker>
          <H>Три уровня официальности</H>
          <div className="mt-5 grid min-h-0 flex-1 grid-cols-3 gap-4">
            {[
              ['Нейтральные', '«Разрешите представиться»', '«Меня зовут…»', 'универсальный регистр'],
              ['Официальные', '«Позвольте представить вам…»', '«Имею честь представить…»', 'высокий статус, протокол'],
              ['Неофициальные', '«Давай знакомиться»', '«Будем знакомы»', 'равный статус, неформальная обстановка'],
            ].map(([level, a, b, note]) => (
              <Card key={level} className="flex h-full flex-col justify-between">
                <div>
                  <p className="font-display text-3xl font-semibold" style={{ color: ink }}>
                    {level}
                  </p>
                  <p className="mt-5 text-2xl leading-snug">{a}</p>
                  <p className="mt-2 text-2xl leading-snug">{b}</p>
                </div>
                <p className="mt-4 border-t pt-3 font-mono text-sm" style={{ borderColor: line, color: muted }}>
                  {note}
                </p>
              </Card>
            ))}
          </div>
        </Frame>
      ),
    },
    {
      id: 'stages',
      ...speak('stages'),
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.1fr_0.9fr] gap-6">
            <div className="flex min-h-0 flex-col">
              <Kicker>04 · этапы</Kicker>
              <H>Последовательность, которую нельзя ломать</H>
              <Rows
                items={[
                  {
                    title: 'Контакт',
                    text: 'Приветствие и зрительный контакт задают тон.',
                  },
                  {
                    title: 'Представление',
                    text: 'Имя, должность, организация. Младший по статусу — первым.',
                  },
                  {
                    title: 'Связка',
                    text: 'Минимум сведений и короткая светская реплика.',
                  },
                  {
                    title: 'Дело',
                    text: 'Переход к теме. Скачок без связки ломает контакт.',
                  },
                ]}
              />
            </div>
            <Shot
              src="/znakomstvo/networking.jpg"
              alt="Нетворкинг на деловом мероприятии"
              className="h-full min-h-0"
              caption="нетворкинг"
            />
          </div>
        </Frame>
      ),
    },
    {
      id: 'intro',
      ...speak('intro'),
      content: (
        <Frame>
          <Kicker>05 · представление</Kicker>
          <H>Себя, через посредника, с именем</H>
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-[0.9fr_1.1fr] gap-5">
            <Shot
              src="/znakomstvo/badge.jpg"
              alt="Бейдж с именем на конференции"
              className="h-full min-h-0"
              caption="имя на виду"
            />
            <div className="flex min-h-0 flex-col gap-3">
              <Card className="flex min-h-0 flex-1 flex-col justify-center">
                <p className="font-mono text-sm" style={{ color: ink }}>
                  способ 1
                </p>
                <p className="font-display mt-1 text-3xl font-semibold">Самопредставление</p>
                <p className="mt-3 text-xl leading-snug" style={{ color: muted }}>
                  Имя, должность, организация и при необходимости цель обращения.
                </p>
              </Card>
              <Card className="flex min-h-0 flex-1 flex-col justify-center">
                <p className="font-mono text-sm" style={{ color: ink }}>
                  способ 2
                </p>
                <p className="font-display mt-1 text-3xl font-semibold">Через третье лицо</p>
                <p className="mt-3 text-xl leading-snug" style={{ color: muted }}>
                  «Позвольте представить вам нашего коллегу…». Посредник выбирает формулу и статус.
                </p>
              </Card>
              <Card className="flex items-center gap-4">
                <p className="font-display shrink-0 text-2xl font-semibold" style={{ color: ink }}>
                  Правило имени
                </p>
                <p className="text-lg leading-snug" style={{ color: muted }}>
                  Сразу повторить: «Очень приятно, Анна Сергеевна» — и использовать в первой реплике.
                </p>
              </Card>
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'nonverbal',
      ...speak('nonverbal'),
      content: (
        <Frame>
          <Kicker>06 · невербалика</Kicker>
          <H>До двух третей первого впечатления</H>
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-[1fr_1.05fr] gap-5">
            <div className="relative min-h-0 overflow-hidden rounded-3xl" style={{ background: ink }}>
              <img
                src="/znakomstvo/handshake2.jpg"
                alt="Деловое рукопожатие"
                className="absolute inset-0 h-full w-full object-cover opacity-45"
              />
              <div className="relative z-10 flex h-full flex-col justify-end p-7 text-white">
                <p className="font-display text-7xl leading-none">≈ 2/3</p>
                <p className="mt-4 text-2xl leading-snug text-white/90">
                  первого впечатления дают невербальные сигналы, а не сами слова представления
                </p>
              </div>
            </div>
            <div className="flex min-h-0 flex-col gap-3">
              {[
                ['Взгляд', 'Устойчивый зрительный контакт без давления'],
                ['Поза', 'Открытая, без скрещённых рук и отворота корпуса'],
                ['Тон', 'Спокойный, согласованный с формулой радости знакомства'],
                ['Рука', 'Рукопожатие умеренной силы + улыбка и имя'],
              ].map(([t, d]) => (
                <Card key={t} className="flex min-h-0 flex-1 items-center gap-4">
                  <span className="font-display w-24 shrink-0 text-2xl font-semibold" style={{ color: ink }}>
                    {t}
                  </span>
                  <span className="text-xl leading-snug" style={{ color: muted }}>
                    {d}
                  </span>
                </Card>
              ))}
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'self',
      ...speak('self'),
      content: (
        <Frame>
          <Kicker>07 · самопрезентация</Kicker>
          <H>Ядро технологии знакомства</H>
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-[1fr_1fr] gap-5">
            <Shot
              src="/znakomstvo/speaker.jpg"
              alt="Выступление и самопрезентация"
              className="h-full min-h-0"
              caption="сцена и роль"
            />
            <div className="flex min-h-0 flex-col gap-3">
              <Card className="flex min-h-0 flex-[1.2] flex-col justify-center">
                <p className="font-mono text-sm" style={{ color: ink }}>
                  Гофман
                </p>
                <p className="font-display mt-1 text-3xl leading-tight font-semibold">Встреча как сцена</p>
                <p className="mt-3 text-xl leading-snug" style={{ color: muted }}>
                  Человек выбирает «сцену», «роль» и средства выражения, рассчитывая на реакцию
                  партнёра.
                </p>
              </Card>
              <Card className="flex min-h-0 flex-1 flex-col justify-center">
                <p className="font-display text-2xl font-semibold" style={{ color: ink }}>
                  Инграциация
                </p>
                <p className="mt-1 text-lg" style={{ color: muted }}>
                  Доброжелательность без угодливости.
                </p>
              </Card>
              <Card className="flex min-h-0 flex-1 flex-col justify-center">
                <p className="font-display text-2xl font-semibold" style={{ color: ink }}>
                  Самопродвижение
                </p>
                <p className="mt-1 text-lg" style={{ color: muted }}>
                  Компетентность без похвальбы и списка регалий.
                </p>
              </Card>
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'techniques',
      ...speak('techniques'),
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] gap-6">
            <div className="flex min-h-0 flex-col">
              <Kicker>08 · приёмы</Kicker>
              <H>Короткий рабочий набор</H>
              <Rows
                items={[
                  {
                    title: 'Я-тезис',
                    text: 'Одно предложение: имя, сфера и ценность для партнёра.',
                  },
                  {
                    title: 'Эмпатия',
                    text: 'Интерес к задачам собеседника вместо монолога о себе.',
                  },
                  {
                    title: 'Уместность',
                    text: 'Формула под статус, возраст и обстановку.',
                  },
                  {
                    title: 'Мера',
                    text: 'Ни ложная скромность, ни перечень заслуг.',
                  },
                ]}
              />
            </div>
            <Shot
              src="/znakomstvo/conversation.jpg"
              alt="Разговор двух коллег"
              className="h-full min-h-0"
              caption="эмпатия в диалоге"
            />
          </div>
        </Frame>
      ),
    },
    {
      id: 'dialogue',
      ...speak('dialogue'),
      content: (
        <Frame>
          <Kicker>09 · разбор</Kicker>
          <H>Диалог на конференции</H>
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-[0.85fr_1.15fr] gap-4">
            <Shot
              src="/znakomstvo/conference.jpg"
              alt="Участники деловой конференции"
              className="h-full min-h-0"
              caption="конференция"
            />
            <div className="flex min-h-0 flex-col gap-3">
              <Card className="flex min-h-0 flex-[1.4] flex-col justify-center overflow-hidden">
                <div className="space-y-2.5 text-base leading-snug sm:text-lg">
                  <p>
                    <span className="font-semibold" style={{ color: ink }}>
                      Е.:
                    </span>{' '}
                    Меня зовут Екатерина Морозова, руководитель проекта в «Векторе».
                  </p>
                  <p>
                    <span className="font-semibold" style={{ color: ink }}>
                      А.:
                    </span>{' '}
                    Алексей Крылов, директор по развитию «Прогресса». Очень приятно.
                  </p>
                  <p>
                    <span className="font-semibold" style={{ color: ink }}>
                      Е.:
                    </span>{' '}
                    Очень приятно, Алексей Иванович. Слушала ваш доклад…
                  </p>
                  <p>
                    <span className="font-semibold" style={{ color: ink }}>
                      А.:
                    </span>{' '}
                    Может, обменяемся контактами?
                  </p>
                </div>
              </Card>
              <div className="grid min-h-0 flex-1 grid-cols-2 gap-3">
                {[
                  ['Полная формула', 'Имя + должность + организация'],
                  ['Повтор имени', '«Алексей Иванович»'],
                  ['Комплимент', 'Ссылка на конкретный доклад'],
                  ['Переход', 'Обмен контактами'],
                ].map(([t, d]) => (
                  <Card key={t} className="flex flex-col justify-center">
                    <p className="font-display text-lg font-semibold" style={{ color: ink }}>
                      {t}
                    </p>
                    <p className="mt-1 text-sm leading-snug" style={{ color: muted }}>
                      {d}
                    </p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'mistakes',
      ...speak('mistakes'),
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[0.9fr_1.1fr] gap-5">
            <Shot
              src="/znakomstvo/eyecontact.jpg"
              alt="Деловой разговор глаз в глаз"
              className="h-full min-h-0"
              caption="согласованность каналов"
            />
            <div className="flex min-h-0 flex-col">
              <Kicker>10 · промахи</Kicker>
              <H>Что ломает первое впечатление</H>
              <div className="mt-4 grid min-h-0 flex-1 grid-cols-2 gap-3">
                {[
                  ['Без имени', '«Я от компании…» — не к кому обратиться'],
                  ['Регалии', 'Длинный список вместо одного тезиса'],
                  ['Нет ответа', 'Вас представили — вы молчите'],
                  ['Фамильярность', 'Неверный регистр к старшему'],
                  ['Рассогласование', 'Слова рады, поза закрыта'],
                  ['Сразу просьба', 'Дело без контактной фазы'],
                ].map(([t, d], i) => (
                  <Card key={t} className="flex min-h-0 flex-col justify-center">
                    <p className="font-mono text-sm" style={{ color: ink }}>
                      {String(i + 1).padStart(2, '0')}
                    </p>
                    <p className="font-display mt-1 text-xl font-semibold">{t}</p>
                    <p className="mt-1 text-sm leading-snug" style={{ color: muted }}>
                      {d}
                    </p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'conclusions',
      ...speak('conclusions'),
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] gap-6">
            <div className="flex min-h-0 flex-col">
              <Kicker>11 · итог</Kicker>
              <H>Пять положений</H>
              <Rows
                items={[
                  {
                    title: 'Технология',
                    text: 'Управляемая последовательность этапов, а не случай.',
                  },
                  {
                    title: 'Структура',
                    text: 'Контакт, представление, связка, переход к делу.',
                  },
                  {
                    title: 'Ядро',
                    text: 'Самопрезентация: нравиться + самопродвижение.',
                  },
                  {
                    title: 'Успех',
                    text: 'Полная формула, имя, комплимент, уместный переход.',
                  },
                  {
                    title: 'Провал',
                    text: 'Нет имени, многословие, фамильярность, рассогласование.',
                  },
                ]}
              />
            </div>
            <Shot
              src="/znakomstvo/coffee.jpg"
              alt="Неформальное деловое знакомство за кофе"
              className="h-full min-h-0"
              caption="контакт состоялся"
            />
          </div>
        </Frame>
      ),
    },
    {
      id: 'sources',
      ...speak('sources'),
      content: (
        <Frame>
          <Kicker>12 · источники</Kicker>
          <H>Литература</H>
          <ul
            className="mt-4 grid min-h-0 flex-1 grid-cols-2 gap-x-8 gap-y-0 text-lg leading-snug"
            style={{ color: muted }}
          >
            {[
              'Гофман И. Представление себя другим в повседневной жизни. М., 2000.',
              'Иссерс О. С. Речевое воздействие. М.: Флинта: Наука, 2011.',
              'Леонтьев А. А. Психология общения. М.: Смысл: Академия, 2008.',
              'Формановская Н. И. Речевой этикет и культура общения. М., 1989.',
              'Стернин И. А. Основы речевого воздействия. Воронеж: Истоки, 2012.',
              'Русский язык и культура речи / под ред. В. И. Максимова. М., 2006.',
              'Грамота.ру — справочный портал «Русский язык».',
              'КиберЛенинка; eLIBRARY.RU — научные электронные библиотеки.',
            ].map((item) => (
              <li key={item} className="flex items-center border-t py-3" style={{ borderColor: line }}>
                {item}
              </li>
            ))}
          </ul>
        </Frame>
      ),
    },
  ],
}
