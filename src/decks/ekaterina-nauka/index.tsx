import type { ReactNode } from 'react'
import type { DeckDefinition } from '../../types'
import { catherineTalk } from './talk'

const theme = 'court-gold' as const

function speak(id: keyof typeof catherineTalk) {
  const entry = catherineTalk[id]
  return { noteTitle: entry.title, notes: entry.notes }
}

function GornyMark() {
  return (
    <img
      src="/gorny/logo.png"
      alt="Герб Горного университета"
      className="pointer-events-none absolute top-4 right-5 z-20 h-14 w-auto object-contain opacity-95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:top-5 sm:right-6 sm:h-16"
    />
  )
}

function Frame({ children, flush = false }: { children: ReactNode; flush?: boolean }) {
  return (
    <div
      className={`relative flex h-full flex-col overflow-hidden bg-[#16110d] text-[#f6f0e6] ${
        flush ? '' : 'px-10 py-7 pr-24 sm:px-12 sm:py-8 sm:pr-28'
      }`}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1.5 bg-[#e4c27a]" />
      <GornyMark />
      {children}
    </div>
  )
}

function Shot({
  src,
  alt,
  className = 'h-full',
}: {
  src: string
  alt: string
  className?: string
}) {
  return <img src={src} alt={alt} className={`w-full object-cover ${className}`} />
}

function Kicker({ children }: { children: ReactNode }) {
  return <p className="font-mono text-sm tracking-wide text-[#e4c27a] sm:text-base">{children}</p>
}

function H({ children }: { children: ReactNode }) {
  return (
    <h1 className="font-brief mt-2 max-w-5xl text-5xl leading-tight font-medium tracking-tight">
      {children}
    </h1>
  )
}

function Rows({
  items,
}: {
  items: { n?: string; title: string; text: string }[]
}) {
  return (
    <ol className="mt-4 flex min-h-0 flex-1 flex-col gap-2 pl-3">
      {items.map((item, index) => (
        <li
          key={item.title}
          className="grid flex-1 grid-cols-[3rem_13.5rem_1fr] items-center gap-4 rounded-2xl border border-[#e4c27a]/15 bg-[#241c16] px-5"
        >
          <span className="font-mono text-lg text-[#e4c27a]">
            {item.n ?? String(index + 1).padStart(2, '0')}
          </span>
          <span className="font-brief text-2xl leading-tight">{item.title}</span>
          <span className="text-xl leading-snug text-[#cbbda8]">{item.text}</span>
        </li>
      ))}
    </ol>
  )
}

export const catherineDeck: DeckDefinition = {
  slug: 'ekaterina-nauka-kultura',
  title: 'Наука и культура в эпоху Екатерины II',
  date: '2026-11-27',
  aspect: '16:9',
  theme,
  subjectId: 'history',
  description: 'История России · Кочергин А. С. · ММ-26-1 · доклад 10–12 минут',
  slides: [
    {
      id: 'title',
      ...speak('title'),
      content: (
        <Frame flush>
          <div className="grid h-full grid-cols-[1.05fr_0.95fr]">
            <div className="flex flex-col justify-between px-12 py-9">
              <div>
                <Kicker>история России · 1762–1796</Kicker>
                <h1 className="font-brief mt-4 text-6xl leading-[0.96] font-medium tracking-tight">
                  Наука и культура
                  <span className="mt-2 block text-[#e4c27a]">Екатерины Второй</span>
                </h1>
                <p className="mt-5 max-w-lg text-2xl leading-snug text-[#cbbda8]">
                  Академия, училища, Эрмитаж и театр. В 1790-м судят Радищева, в 1792-м сажают Новикова.
                </p>
                <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3">
                  {[
                    ['1762–1796', 'тридцать четыре года'],
                    ['1768–1774', 'экспедиции Академии'],
                    ['5 августа 1786', 'устав народных училищ'],
                    ['1790 и 1792', 'Радищев, затем Новиков'],
                  ].map(([year, label]) => (
                    <li key={year}>
                      <p className="font-mono text-sm text-[#e4c27a]">{year}</p>
                      <p className="text-lg leading-tight">{label}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-[#e4c27a]/25 pt-4">
                <p className="text-2xl">Кочергин Александр Сергеевич</p>
                <p className="mt-1 font-mono text-lg text-[#e4c27a]">группа ММ-26-1</p>
              </div>
            </div>
            <div className="relative h-full overflow-hidden">
              <Shot src="/ekaterina/palace.jpg" alt="Дворец на реке в сумерках" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#16110d] via-transparent to-transparent" />
              <p className="absolute right-4 bottom-4 font-mono text-xs text-white/75">иллюстрация</p>
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'epoch',
      ...speak('epoch'),
      content: (
        <Frame>
          <div className="pl-3">
            <Kicker>01 · рамка</Kicker>
            <H>Тридцать четыре года одного вкуса нет</H>
          </div>
          <Rows
            items={[
              {
                title: '1762',
                text: 'Начало правления. Зимний ещё говорит барокко Растрелли: дворец достроен к старту эпохи.',
              },
              {
                title: 'Классицизм',
                text: 'Дальше город переходит на колонну и спокойную плоскость: Старов, Казаков, Кваренги, Камерон.',
              },
              {
                title: 'Репутация',
                text: 'Вольтер в переписке с 1763 года. Дидро в Петербурге в 1773–1774-м. Библиотека Дидро куплена в 1765-м.',
              },
              {
                title: 'Кадры',
                text: 'Службе нужны учителя, медики, инженеры. Отсюда свои учреждения рядом с приглашёнными именами.',
              },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'institutions',
      ...speak('institutions'),
      content: (
        <Frame>
          <div className="pl-3">
            <Kicker>02 · опоры</Kicker>
            <H>Четыре учреждения, не «расцвет вообще»</H>
          </div>
          <Rows
            items={[
              {
                title: 'Академия наук',
                text: 'С 1724 года. При Екатерине: возвращение Эйлера в 1766-м, экспедиции 1768–1774, Дашкова — директор с 1783-го.',
              },
              {
                title: 'Университет',
                text: 'Москва, 1755, Ломоносов и Шувалов. При Екатерине учит дальше и связывает науку с книгой.',
              },
              {
                title: 'ВЭО, 1765',
                text: 'Вольное экономическое общество — первое учёное общество вне Академии. Земля, промыслы, польза.',
              },
              {
                title: '1783',
                text: 'Российская академия — язык и словесность. Президент та же Дашкова. Две академии, одна воля.',
              },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'people',
      ...speak('people'),
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[0.82fr_1.18fr] gap-6 pl-3">
            <div className="relative h-full overflow-hidden rounded-3xl border border-[#e4c27a]/20">
              <Shot src="/ekaterina/cabinet.jpg" alt="Кабинет с глобусом и приборами" className="absolute inset-0 h-full" />
              <p className="absolute top-3 right-3 font-mono text-xs text-white/75">иллюстрация</p>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#16110d] to-transparent px-5 pt-16 pb-4">
                <Kicker>03 · люди</Kicker>
                <p className="font-brief mt-1 text-3xl leading-tight">Наука внутри страны</p>
              </div>
            </div>
            <ol className="flex h-full flex-col gap-2">
              {[
                ['Эйлер', '1766–1783, Петербург. Математика и механика. Слепой, продолжает диктовать работы.'],
                ['Паллас', 'Экспедиции и опись: природа, руды, народы. Империя переводится на язык науки.'],
                ['Ползунов', 'Барнаул, проект 1763, машина 1766. Умер в мае 1766-го. Опыт есть, хода в промышленность нет.'],
                ['Кулибин', 'С 1769 в Академии. Часы-яйцо, модель моста через Неву, прожектор. Мост не построен.'],
              ].map(([t, d]) => (
                <li key={t} className="flex flex-1 flex-col justify-center rounded-2xl border border-[#e4c27a]/15 bg-[#241c16] px-4">
                  <p className="font-brief text-2xl text-[#e4c27a]">{t}</p>
                  <p className="mt-1 text-lg leading-snug text-[#f6f0e6]">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </Frame>
      ),
    },
    {
      id: 'expeditions',
      ...speak('expeditions'),
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.15fr_0.85fr] gap-6 pl-3">
            <div className="relative h-full overflow-hidden rounded-3xl border border-[#e4c27a]/20">
              <Shot src="/ekaterina/expedition.jpg" alt="Лодка экспедиции на реке" className="absolute inset-0 h-full" />
              <p className="absolute top-3 right-3 font-mono text-xs text-white/75">иллюстрация</p>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#16110d] via-[#16110d]/80 to-transparent px-6 pt-20 pb-5">
                <Kicker>04 · 1768–1774</Kicker>
                <p className="font-brief mt-1 text-4xl leading-tight">Академия выходит из столицы</p>
              </div>
            </div>
            <div className="flex h-full flex-col justify-between">
              <H>Опись своей страны</H>
              {[
                ['Отряды', 'Паллас, Лепёхин, Гмелин, Гюльденштедт, Георги. Волга, Урал, Сибирь, юг.'],
                ['Двойная цель', 'Руды, почвы, растения — и языки, вера, хозяйство людей.'],
                ['Зачем', 'Без описи нет ни руды, ни спора с Европой о том, что Россия не белое пятно.'],
                ['Итог', 'Многотомные путешествия, коллекции, карты. Это государственное предприятие.'],
              ].map(([t, d]) => (
                <div key={t} className="border-t border-[#e4c27a]/20 pt-2">
                  <p className="font-brief text-2xl text-[#e4c27a]">{t}</p>
                  <p className="text-lg leading-snug">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'school',
      ...speak('school'),
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[0.78fr_1.22fr] gap-6 pl-3">
            <div className="relative h-full overflow-hidden rounded-3xl border border-[#e4c27a]/20">
              <Shot src="/ekaterina/school.jpg" alt="Зал женского училища" className="absolute inset-0 h-full" />
              <p className="absolute top-3 right-3 font-mono text-xs text-white/70">иллюстрация</p>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#16110d] to-transparent px-4 pt-16 pb-4">
                <p className="font-brief text-3xl leading-tight">Смольный, 1764</p>
                <p className="text-lg text-[#f6f0e6]">Верх сетки, не вся школа</p>
              </div>
            </div>
            <div className="flex h-full flex-col">
              <Kicker>05 · воспитание</Kicker>
              <H>Сначала институт, потом устав</H>
              <ol className="mt-3 flex min-h-0 flex-1 flex-col gap-2">
                {[
                  ['Бецкой', '1764: закрытое воспитание, «новый человек» вне дурной среды.'],
                  ['Дома', 'Воспитательные дома: Москва 1763, Петербург 1770.'],
                  ['5 августа 1786', 'Устав народных училищ. Главное — 4 класса, малое — 2.'],
                  ['Программа', 'Чтение, письмо, счёт, история, география. В главных — физика и архитектура.'],
                  ['Мера', 'К концу века сотни училищ и десятки тысяч учеников. Система есть, охват ещё узок.'],
                ].map(([t, d]) => (
                  <li key={t} className="flex flex-1 flex-col justify-center rounded-xl border border-[#e4c27a]/15 bg-[#241c16] px-4">
                    <p className="font-brief text-xl text-[#e4c27a]">{t}</p>
                    <p className="text-lg leading-snug">{d}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'philosophes',
      ...speak('philosophes'),
      content: (
        <Frame>
          <div className="pl-3">
            <Kicker>06 · Наказ, 1767</Kicker>
            <H>Наказ редактирует власть, не отменяет её</H>
          </div>
          <Rows
            items={[
              {
                title: 'Вольтер',
                text: 'Многолетняя переписка. Европа читает императрицу как собеседницу философов.',
              },
              {
                title: 'Дидро',
                text: 'В Петербурге в 1773–1774. Библиотека куплена ещё при его жизни и оставлена ему.',
              },
              {
                title: 'Наказ, 1767',
                text: 'Монтескьё и Беккариа: закон, суд, мера наказания. Комиссия открыта 30 июля 1767 года.',
              },
              {
                title: 'Предел',
                text: 'Крепостное право не снято. С турецкой войной 1768 года комиссию сворачивают.',
              },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'letters',
      ...speak('letters'),
      content: (
        <Frame>
          <div className="pl-3">
            <Kicker>07 · слово</Kicker>
            <H>Ода, комедия и журнал, который кусается</H>
          </div>
          <Rows
            items={[
              {
                title: 'Фелица',
                text: 'Державин, 1782–1783. Похвала Екатерине разговорным языком: ода перестаёт быть только мрамором.',
              },
              {
                title: 'Недоросль',
                text: 'Фонвизин. Первая постановка 24 сентября 1782 года. Митрофан — провал воспитания, не просто шут.',
              },
              {
                title: '1769',
                text: '«Всякая всячина» при участии императрицы. Новиков отвечает «Трутнем» и «Живописцем».',
              },
              {
                title: 'Книга',
                text: 'Дальше Новиков — типография, дешёвые издания, московский круг. Смех доходит до крепостного права.',
              },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'city',
      ...speak('city'),
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.05fr_0.95fr] gap-6 pl-3">
            <div className="flex h-full flex-col">
              <Kicker>08 · камень</Kicker>
              <H>Город как доказательство</H>
              <ol className="mt-3 flex min-h-0 flex-1 flex-col gap-2">
                {[
                  ['Старов', 'Таврический дворец.'],
                  ['Камерон', 'Галерея в Царском Селе.'],
                  ['Кваренги', 'Петербургские корпуса, в том числе Академия наук.'],
                  ['Казаков', 'Сенат в Кремле и московская классика.'],
                  ['Баженов', 'Кремлёвский дворец не построен. Царицыно начато и брошено.'],
                  ['1782', 'Фальконе: «Медный всадник» открыт 7 августа. Пётр как преемство.'],
                ].map(([t, d]) => (
                  <li key={t} className="grid flex-1 grid-cols-[8.5rem_1fr] items-center rounded-xl border border-[#e4c27a]/15 bg-[#241c16] px-4">
                    <span className="font-brief text-xl text-[#e4c27a]">{t}</span>
                    <span className="text-lg leading-snug">{d}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="relative h-full overflow-hidden rounded-3xl border border-[#e4c27a]/20">
              <Shot src="/ekaterina/monument.jpg" alt="Конный памятник на гранитной глыбе" className="absolute inset-0 h-full" />
              <p className="absolute top-3 right-3 font-mono text-xs text-white/80">иллюстрация</p>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#16110d] via-[#16110d]/75 to-transparent px-5 pt-20 pb-4">
                <p className="font-brief text-3xl">Эрмитаж с 1764</p>
                <p className="mt-1 text-lg leading-snug">Собрание Гоцковского — более двухсот картин. Стена тоже дипломатия.</p>
              </div>
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'arts',
      ...speak('arts'),
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[1.15fr_0.85fr] gap-6 pl-3">
            <div className="relative h-full overflow-hidden rounded-3xl border border-[#e4c27a]/20">
              <Shot src="/ekaterina/theatre.jpg" alt="Свечной придворный театр" className="absolute inset-0 h-full" />
              <p className="absolute top-3 right-3 font-mono text-xs text-white/80">иллюстрация</p>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#16110d] to-transparent px-5 pt-16 pb-4">
                <Kicker>09 · сцена и лицо</Kicker>
                <p className="font-brief text-3xl">Театр становится регулярным</p>
              </div>
            </div>
            <ol className="flex h-full flex-col gap-2">
              {[
                ['Портрет', 'Рокотов, Левицкий, Боровиковский. Смолянки Левицкого — воспитанница как государственная тема.'],
                ['Сцена', 'Труппа с 1756 года. «Недоросль» идёт в столице. Эрмитажный театр собирает двор.'],
                ['Урок', 'На подмостках колонна и миф. Рядом русская комедия о дворне, сказанная по-русски.'],
                ['Хор', 'Бортнянский приводит придворное и церковное пение к ясному многоголосию.'],
              ].map(([t, d]) => (
                <li key={t} className="flex flex-1 flex-col justify-center rounded-2xl border border-[#e4c27a]/15 bg-[#241c16] px-4">
                  <p className="font-brief text-2xl text-[#e4c27a]">{t}</p>
                  <p className="mt-1 text-lg leading-snug">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </Frame>
      ),
    },
    {
      id: 'limit',
      ...speak('limit'),
      content: (
        <Frame>
          <div className="pl-3">
            <Kicker>10 · 1790 и 1792</Kicker>
            <H>Учреждения живут. Самостоятельное слово — нет</H>
          </div>
          <Rows
            items={[
              {
                title: '1773–1775',
                text: 'Пугачёв. Крепостной порядок держится силой. Тон власти жёстче, Академию при этом не закрывают.',
              },
              {
                title: '1789',
                text: 'Французская революция. Мода разума 1760-х в 1790-е читается как угроза.',
              },
              {
                title: 'Радищев',
                text: '1790, «Путешествие из Петербурга в Москву». Арест, смертный приговор, замена ссылкой в Илимск.',
              },
              {
                title: 'Новиков',
                text: '1792, арест. Шлиссельбург без открытого большого суда. Освободит Павел в 1796-м.',
              },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'conclusions',
      ...speak('conclusions'),
      content: (
        <Frame>
          <div className="pl-3">
            <Kicker>11 · итог</Kicker>
            <H>Пять положений</H>
          </div>
          <Rows
            items={[
              {
                title: 'Политика',
                text: '1765 — Вольное экономическое общество, 1783 — Российская академия, 1786 — устав училищ.',
              },
              {
                title: 'Наука',
                text: 'Эйлер, экспедиции, Ползунов, Кулибин. Рядом потолок: модель моста есть, завода под неё нет.',
              },
              {
                title: 'Школа',
                text: 'Смольный — узкий верх. Устав 1786 года — первая сетка. Охват страны ещё мал.',
              },
              {
                title: 'Город',
                text: 'Державин и Фонвизин, классицизм, Эрмитаж и Фальконе говорят по-русски и по-европейски сразу.',
              },
              {
                title: 'Граница',
                text: 'После 1789 года она явная. Радищев и Новиков — там, где слово для власти уже бунт.',
              },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'sources',
      ...speak('sources'),
      content: (
        <Frame>
          <div className="pl-3">
            <Kicker>12 · источники</Kicker>
            <H>Литература</H>
          </div>
          <ul className="mt-3 grid min-h-0 flex-1 grid-cols-2 grid-rows-5 gap-x-8 pl-3 text-lg leading-snug text-[#cbbda8]">
            {[
              'Каменский А. Б. Российская империя в XVIII веке: традиции и модернизация. М., 1999.',
              'Мадариага И. де. Россия в эпоху Екатерины Великой. М., 2002.',
              'Омельченко О. А. «Законная монархия» Екатерины Второй. М., 1993.',
              'Лотман Ю. М. Беседы о русской культуре. СПб., 1994.',
              'Павленко Н. И. Екатерина Великая. М., 1999.',
              'Екатерина II. Наказ Комиссии о сочинении проекта нового Уложения. 1767.',
              'Устав народных училищ в Российской империи. 5 августа 1786.',
              'Фонвизин Д. И. Недоросль. 1782.',
              'Державин Г. Р. Фелица. 1782–1783.',
              'Радищев А. Н. Путешествие из Петербурга в Москву. 1790.',
            ].map((line) => (
              <li key={line} className="flex items-center border-t border-[#e4c27a]/20">
                {line}
              </li>
            ))}
          </ul>
        </Frame>
      ),
    },
  ],
}
