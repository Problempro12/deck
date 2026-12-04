import type { ReactNode } from 'react'
import type { DeckDefinition } from '../../types'
import { alexanderTalk } from './talk'

const theme = 'north-frost' as const

function speak(id: keyof typeof alexanderTalk) {
  const entry = alexanderTalk[id]
  return { noteTitle: entry.title, notes: entry.notes }
}

function GornyMark() {
  return (
    <img
      src="/gorny/logo.png"
      alt="Герб Горного университета"
      className="pointer-events-none absolute top-4 right-5 z-40 h-14 w-auto object-contain opacity-95 sm:top-5 sm:right-6 sm:h-16"
    />
  )
}

function Frame({
  children,
  tone = 'ice',
}: {
  children: ReactNode
  tone?: 'ice' | 'guilt' | 'fire'
}) {
  const bg = tone === 'guilt' ? 'ax-guilt' : 'ax-aurora'
  return (
    <div className={`ax-live relative flex h-full flex-col overflow-hidden text-[#e7eef8] ${bg}`}>
      <div className="ax-beam pointer-events-none absolute inset-y-0 left-0 z-20 w-1/4" />
      {tone === 'guilt' ? <div className="ax-ignite pointer-events-none absolute inset-0 z-20" /> : null}
      <GornyMark />
      <div className="relative z-10 flex h-full flex-col px-10 py-7 pr-24 sm:px-12 sm:py-8 sm:pr-28">{children}</div>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-30 w-1 bg-[#9fd0ff]" />
    </div>
  )
}

function Kicker({ children }: { children: ReactNode }) {
  return <p className="font-mono text-sm tracking-wide text-[#9fd0ff] sm:text-base">{children}</p>
}

function H({ children }: { children: ReactNode }) {
  return (
    <h1 className="ax-title font-display mt-2 max-w-5xl text-5xl leading-tight font-medium tracking-tight">
      <span>{children}</span>
    </h1>
  )
}

function Rows({ items }: { items: { n?: string; title: string; text: string }[] }) {
  return (
    <ol className="ax-rise mt-4 flex min-h-0 flex-1 flex-col gap-2 pl-2">
      {items.map((item, index) => (
        <li
          key={item.title}
          className="grid flex-1 grid-cols-[3rem_13rem_1fr] items-center gap-4 rounded-2xl border border-[#9fd0ff]/15 bg-[#12182a]/80 px-5"
        >
          <span className="font-mono text-lg text-[#9fd0ff]">{item.n ?? String(index + 1).padStart(2, '0')}</span>
          <span className="font-display text-2xl leading-tight">{item.title}</span>
          <span className="text-xl leading-snug text-[#c5d2e4]">{item.text}</span>
        </li>
      ))}
    </ol>
  )
}

export const alexanderDeck: DeckDefinition = {
  slug: 'lichnost-aleksandra-i',
  title: 'Личность Александра I (1777–1825)',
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
        <Frame>
          <div className="flex h-full flex-col pl-2">
            <div>
              <Kicker>история России · личность</Kicker>
              <h1 className="ax-title font-display mt-4 text-7xl leading-[0.96] font-medium tracking-tight">
                <span>Личность</span>
                <span className="text-[#9fd0ff]">Александра I</span>
              </h1>
              <p className="ax-draw mt-5 h-px w-72 bg-[#9fd0ff]" />
              <p className="mt-4 max-w-3xl text-2xl leading-snug text-[#c5d2e4]">
                Наполеон видел Тальма Севера. Герцен — коронованного Гамлета. Оба прозвища про одну роль: ученик закона, который не выпускает корону.
              </p>
            </div>
            <ol className="ax-rise mt-4 flex min-h-0 flex-1 flex-col gap-2">
              {[
                ['1777', 'Рождён для бабки, не для отца. Двор Екатерины раньше отцовского дома.'],
                ['1801', 'Ночь в Михайловском замке. Отречение, которого он ждал, обернулось убийством.'],
                ['1812', 'После Москвы мира не берёт. Здесь ученик Лагарпа не колеблется.'],
                ['1825', 'Таганрог, 19 ноября. Легенда о Кузьмиче придёт позже и фактом не станет.'],
              ].map(([year, text]) => (
                <li
                  key={year}
                  className="grid flex-1 grid-cols-[6.5rem_1fr] items-center rounded-2xl border border-[#9fd0ff]/15 bg-[#12182a]/75 px-5"
                >
                  <span className="font-display text-3xl text-[#9fd0ff]">{year}</span>
                  <span className="text-xl leading-snug">{text}</span>
                </li>
              ))}
            </ol>
            <div className="mt-4 flex items-end justify-between border-t border-[#9fd0ff]/25 pt-4">
              <div>
                <p className="text-2xl">Кочергин Александр Сергеевич</p>
                <p className="mt-1 font-mono text-lg text-[#9fd0ff]">группа ММ-26-1</p>
              </div>
              <p className="font-display text-5xl tracking-tight text-[#9fd0ff]">1777–1825</p>
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'sphinx',
      ...speak('sphinx'),
      content: (
        <Frame>
          <div className="pl-2">
            <Kicker>01 · формула</Kicker>
            <H>Не тайна. Раскол, который видно по делам</H>
          </div>
          <Rows
            items={[
              { title: '1777', text: '12 (23) декабря, Петербург. Сын Павла и Марии Фёдоровны, воспитанник Екатерины.' },
              { title: 'Два обещания', text: 'Закон и представительство — в разговоре. Единоличная воля — в подписи.' },
              { title: 'Пушкин', text: '«Властитель слабый и лукавый». Десятая глава «Онегина». Это оценка, не туман.' },
              { title: '1825', text: '19 ноября (1 декабря), Таганрог. Даже смерть он оставляет стране не до конца объявленной.' },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'upbringing',
      ...speak('upbringing'),
      content: (
        <Frame>
          <div className="pl-2">
            <Kicker>02 · откуда два лица</Kicker>
            <H>Его собирали два двора</H>
          </div>
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-[1fr_auto_1fr] gap-3 pl-2">
            <article className="ax-left flex flex-col rounded-3xl border border-[#9fd0ff]/20 bg-[#12182a]/85 p-5">
              <p className="font-mono text-sm text-[#9fd0ff]">бабка</p>
              <p className="font-display mt-1 text-4xl leading-none">Екатерина</p>
              <ul className="mt-3 flex min-h-0 flex-1 flex-col gap-2">
                {[
                  'Забирает внука у Павла и Марии Фёдоровны и растит как свой проект.',
                  'Лагарп, примерно 1784–1795: разум, закон, достоинство человека.',
                  'Ученик пишет ему уже императором. Урок свободы сидит на будущем троне.',
                ].map((line) => (
                  <li key={line} className="flex flex-1 items-center rounded-xl bg-[#070d1c]/50 px-3 text-lg leading-snug">
                    {line}
                  </li>
                ))}
              </ul>
            </article>
            <div className="ax-seam w-px bg-[#9fd0ff] shadow-[0_0_18px_rgb(159_208_255/0.8)]" />
            <article className="ax-right flex flex-col rounded-3xl border border-[#ff5d4a]/25 bg-[#1a1218]/90 p-5">
              <p className="font-mono text-sm text-[#ff8d7d]">отец</p>
              <p className="font-display mt-1 text-4xl leading-none">Павел</p>
              <ul className="mt-3 flex min-h-0 flex-1 flex-col gap-2">
                {[
                  'С 1796 года Александр видит страх, муштру и непредсказуемую волю.',
                  'Брак 1793 года с Елизаветой Алексеевной ранний и холодный.',
                  'В этом доме власть берут заговором. К 1801-му он это уже знает.',
                ].map((line) => (
                  <li key={line} className="flex flex-1 items-center rounded-xl bg-black/20 px-3 text-lg leading-snug">
                    {line}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </Frame>
      ),
    },
    {
      id: 'night',
      ...speak('night'),
      content: (
        <Frame tone="guilt">
          <div className="pl-2">
            <Kicker>03 · Михайловский замок</Kicker>
            <h1 className="ax-title font-display mt-2 text-6xl leading-none font-medium">
              <span>11 марта 1801</span>
            </h1>
            <p className="mt-3 max-w-3xl text-2xl text-[#f0d2cc]">Ночь, после которой мягкость манер уже не невинность.</p>
          </div>
          <Rows
            items={[
              { title: 'Знал', text: 'Пален, Панин, Зубовы. Для него условие — отречение отца, не смерть.' },
              { title: 'Убийство', text: 'Павел убит в замке. Сын в ту ночь во дворце. Утром он император.' },
              { title: 'После', text: 'Отречения не было. В письмах Лагарпу он возвращается к этой ночи. Крепостное право не отменяет.' },
              { title: 'Манифест', text: 'Править «по законам и по сердцу бабки». Программа и щит от тени Павла.' },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'committee',
      ...speak('committee'),
      content: (
        <Frame>
          <div className="pl-2">
            <Kicker>04 · 1801–1803</Kicker>
            <H>Негласный комитет обещает больше, чем подписывает</H>
          </div>
          <Rows
            items={[
              { title: 'Четверо', text: 'Кочубей, Новосильцев, Чарторыйский, Строганов. Тайный кружок против большого двора.' },
              { title: '1802', text: '8 сентября — министерства вместо коллегий. Государство получает имена ведомств.' },
              { title: '1803', text: '20 февраля — вольные хлебопашцы. За царствование выходят десятки тысяч душ, не миллионы.' },
              { title: '1804', text: 'Университеты: Дерпт, Вильно, Харьков, Казань. Устав даёт автономию. Цензура ещё мягкая.' },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'speransky',
      ...speak('speransky'),
      content: (
        <Frame>
          <div className="grid h-full min-h-0 grid-cols-[0.9fr_1.1fr] gap-5 pl-2">
            <div className="ax-left flex h-full flex-col rounded-3xl border border-[#9fd0ff]/20 bg-[#12182a]/85 p-6">
              <Kicker>05 · 1809–1812</Kicker>
              <p className="font-display mt-2 text-5xl leading-[0.95]">Сперанский</p>
              <p className="ax-draw mt-3 h-px w-full bg-[#9fd0ff]" />
              <ul className="mt-3 flex min-h-0 flex-1 flex-col gap-2 text-xl leading-snug">
                {[
                  'План 1809 года Александр принимает и тут же начинает резать.',
                  'Государственный совет — кусок проекта, не конституция.',
                  'В марте 1812-го он отдаёт Сперанского двору.',
                ].map((line) => (
                  <li key={line} className="flex flex-1 items-center rounded-xl bg-[#070d1c]/45 px-3">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <ol className="ax-rise flex h-full flex-col gap-2">
              {[
                ['1809', '«Введение к уложению государственных законов»: совет, дума, закон выше личного приказа.'],
                ['1810', '1 января открыт Государственный совет. Это кусок плана, не весь план.'],
                ['Чин', 'Экзамен 1809 года злит дворян: службу больше не берут одной породой.'],
                ['Март 1812', 'Опала. Нижний, потом Пермь. Повод собирает двор. Подпись ставит Александр.'],
              ].map(([title, text]) => (
                <li key={title} className="flex flex-1 flex-col justify-center rounded-2xl border border-[#9fd0ff]/15 bg-[#12182a]/80 px-4">
                  <p className="font-display text-2xl text-[#9fd0ff]">{title}</p>
                  <p className="mt-1 text-lg leading-snug">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Frame>
      ),
    },
    {
      id: 'actor',
      ...speak('actor'),
      content: (
        <Frame>
          <div className="pl-2">
            <Kicker>06 · три оценки</Kicker>
            <H>Тильзит, Варшава и десятая глава</H>
          </div>
          <div className="ax-rise mt-4 grid min-h-0 flex-1 grid-cols-3 gap-3 pl-2">
            {(
              [
                ['Тильзит', ['25 июня 1807 года, плот на Немане.', 'Мир и союз с Наполеоном, блокада Англии.', 'Отсюда прозвище «Тальма Севера».']],
                ['Польша', ['В 1815 году царству Польскому дана конституция.', 'России такой грамоты нет.', 'Уставная грамота Новосильцева в действие не введена.']],
                ['Пушкин', ['«Дней Александровых прекрасное начало».', 'И в десятой главе «Онегина»:', '«властитель слабый и лукавый».']],
              ] as const
            ).map(([title, lines]) => (
              <article key={title} className="flex flex-col rounded-3xl border border-[#9fd0ff]/15 bg-[#12182a]/80 p-5">
                <p className="font-display text-4xl text-[#9fd0ff]">{title}</p>
                <ul className="mt-3 flex min-h-0 flex-1 flex-col gap-2">
                  {lines.map((line) => (
                    <li key={line} className="flex flex-1 items-center rounded-xl bg-[#070d1c]/45 px-3 text-lg leading-snug">
                      {line}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Frame>
      ),
    },
    {
      id: 'war',
      ...speak('war'),
      content: (
        <Frame tone="fire">
          <div className="grid h-full min-h-0 grid-cols-[0.82fr_1.18fr] gap-5 pl-2">
            <div className="ax-fire relative h-full overflow-hidden rounded-3xl border border-[#e7a15a]/30">
              <div className="ax-ember absolute inset-0" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-mono text-sm text-[#ffd7b0]">горизонт Москвы</p>
                <p className="font-display text-7xl leading-none">1812</p>
              </div>
            </div>
            <div className="flex h-full flex-col">
              <Kicker>07 · решение, которое не дрогнуло</Kicker>
              <ol className="ax-rise mt-3 flex min-h-0 flex-1 flex-col gap-2">
                {[
                  ['Тильзит', '1807. Союз и блокада. Дворянство считает это унижением.'],
                  ['Неман', 'Июнь 1812-го. На Бородине его нет: армию отдают Кутузову.'],
                  ['Москва', 'Переговоров после пожара он не берёт, пока враг на своей земле.'],
                  ['Париж', '31 марта 1814, новый стиль. Победа не возвращает Сперанского. Она крестит хранителя.'],
                ].map(([title, text]) => (
                  <li key={title} className="flex flex-1 flex-col justify-center rounded-2xl border border-[#e7a15a]/20 bg-[#141018]/80 px-4">
                    <p className="font-display text-2xl text-[#ffc48a]">{title}</p>
                    <p className="text-lg leading-snug">{text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'alliance',
      ...speak('alliance'),
      content: (
        <Frame>
          <div className="pl-2">
            <Kicker>08 · после славы</Kicker>
            <H>Священный союз он пишет сам</H>
          </div>
          <Rows
            items={[
              { title: '1815', text: '14 (26) сентября, Париж. Александр, Франц и Фридрих Вильгельм. Государи — братья во Христе.' },
              { title: 'Не Меттерних', text: 'Полицейский порядок союза будет позже. Зерно текста — александровское.' },
              { title: 'Голицын', text: 'Библейское общество и чтение Писания. Крюденер усиливает тон, не изобретает его.' },
              { title: 'Климат', text: 'Автономия университетов больше не его язык. Офицеры парижского похода читают это как измену.' },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'arakcheev',
      ...speak('arakcheev'),
      content: (
        <Frame tone="guilt">
          <div className="pl-2">
            <Kicker>09 · поздняя воля</Kicker>
            <H>Аракчеев исполняет. Решает Александр</H>
          </div>
          <Rows
            items={[
              { title: 'Канал', text: 'Внутренние дела идут через Аракчеева. Последняя подпись остаётся царской.' },
              { title: '1810 / 1816', text: 'Поселения: сначала проба, потом сеть. Солдат должен сам кормить армию.' },
              { title: 'Чугуев', text: '1819 год. Бунт подавлен жестоко. Устав на бумаге он не отменяет.' },
              { title: '1820', text: 'Семёновский полк. Из Троппау это прочитано как революция. Полк раскассирован.' },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'taganrog',
      ...speak('taganrog'),
      content: (
        <Frame>
          <div className="pl-2">
            <Kicker>10 · ноябрь 1825</Kicker>
            <H>19 ноября 1825. Кузьмич — не документ</H>
          </div>
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-[1fr_auto_1fr] gap-3 pl-2">
            <article className="ax-left flex flex-col rounded-3xl border border-[#9fd0ff]/20 bg-[#12182a]/85 p-5">
              <p className="font-display text-4xl">Таганрог</p>
              <ul className="mt-3 flex min-h-0 flex-1 flex-col gap-2">
                {[
                  'Осень 1825-го уезжает с Елизаветой Алексеевной на юг.',
                  '19 ноября умирает. Врачи описывают горячку, двор фиксирует смерть.',
                  'Манифест 16 августа 1823 года о Николае лежит запечатанным.',
                ].map((line) => (
                  <li key={line} className="flex flex-1 items-center rounded-xl bg-[#070d1c]/50 px-3 text-lg leading-snug">
                    {line}
                  </li>
                ))}
              </ul>
            </article>
            <div className="ax-seam w-px bg-[#9fd0ff]" />
            <article className="ax-right flex flex-col rounded-3xl border border-[#9fd0ff]/15 bg-[#101624]/90 p-5">
              <p className="font-display text-4xl text-[#9fd0ff]">Кузьмич</p>
              <ul className="mt-3 flex min-h-0 flex-1 flex-col gap-2">
                {[
                  'Сибирский старец умер в Томске в 1864 году.',
                  'Молва узнала в нём императора, который будто не умер, а ушёл.',
                  'Подмены источники не подтверждают. Страна дорисовала ещё одно лицо.',
                ].map((line) => (
                  <li key={line} className="flex flex-1 items-center rounded-xl bg-black/20 px-3 text-lg leading-snug">
                    {line}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </Frame>
      ),
    },
    {
      id: 'conclusions',
      ...speak('conclusions'),
      content: (
        <Frame>
          <div className="pl-2">
            <Kicker>11 · итог</Kicker>
            <H>Пять положений</H>
          </div>
          <Rows
            items={[
              { title: '1801', text: '11 марта отца убивают, а не получают отречение. Манифест 12 марта обещает законы Екатерины.' },
              { title: '11 марта', text: 'Павла убивают в замке. Манифест 12 марта обещает правление по законам Екатерины.' },
              { title: '1802–1810', text: '8 министерств, указ о хлебопашцах, университеты, Государственный совет. Думы и отмены крепостного права нет.' },
              { title: '1812–1816', text: 'Мира после Москвы нет. В 1815-м — Священный союз. С 1816-го — военные поселения.' },
              { title: '1825', text: 'Умер 19 ноября в Таганроге. Манифест о Николае от 16 августа 1823 года так и не был объявлен.' },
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
          <div className="pl-2">
            <Kicker>12 · источники</Kicker>
            <H>Литература</H>
          </div>
          <ul className="ax-rise mt-3 grid min-h-0 flex-1 grid-cols-2 grid-rows-5 gap-x-8 pl-2 text-lg leading-snug text-[#c5d2e4]">
            {[
              'Шильдер Н. К. Император Александр Первый, его жизнь и царствование. Т. 1–4. СПб., 1897–1898.',
              'Сахаров А. Н. Александр I. М., 1998.',
              'Мироненко С. В. Самодержавие и реформы. Политическая борьба в России в начале XIX в. М., 1989.',
              'Рей М.-П. Александр I. М., 2013.',
              'Троицкий Н. А. Александр I и Наполеон. М., 1994.',
              'Предтеченский А. В. Очерки общественно-политической истории России в первой четверти XIX века. М.; Л., 1957.',
              'Манифест о восшествии на престол. Март 1801.',
              'Указ о вольных хлебопашцах. 20 февраля 1803.',
              'Акт Священного союза. 14 (26) сентября 1815.',
              'Пушкин А. С. Евгений Онегин, глава 10: «Властитель слабый и лукавый».',
            ].map((line) => (
              <li key={line} className="flex items-center border-t border-[#9fd0ff]/20">
                {line}
              </li>
            ))}
          </ul>
        </Frame>
      ),
    },
  ],
}
