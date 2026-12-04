import type { ReactNode } from 'react'
import type { DeckDefinition } from '../../types'
import { pairTalk } from './talk'

const theme = 'iron-pair' as const
const ink = '#9ec4d4'
const brass = '#e0a45a'

function speak(id: keyof typeof pairTalk) {
  const entry = pairTalk[id]
  return { noteTitle: entry.title, notes: entry.notes }
}

function GornyMark() {
  return (
    <img
      src="/gorny/logo.png"
      alt="Герб Горного университета"
      className="pointer-events-none absolute top-4 right-5 z-20 h-14 w-auto object-contain opacity-95 sm:top-5 sm:right-7 sm:h-16"
    />
  )
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[#14110e] text-[#f4efe6]">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1" style={{ background: ink }} />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-1" style={{ background: brass }} />
      <GornyMark />
      <div className="relative flex h-full flex-col px-10 py-6 pr-24 sm:px-12 sm:py-7 sm:pr-28">{children}</div>
    </div>
  )
}

function Kicker({ children }: { children: ReactNode }) {
  return <p className="font-mono text-sm tracking-wide text-[#e0a45a] sm:text-base">{children}</p>
}

function H({ children }: { children: ReactNode }) {
  return <h1 className="font-display mt-1 max-w-5xl text-5xl leading-tight font-medium tracking-tight">{children}</h1>
}

function Rows({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="pair-rise mt-3 flex min-h-0 flex-1 flex-col gap-2">
      {items.map((item, index) => (
        <li
          key={item.title}
          className="grid flex-1 grid-cols-[3rem_12.5rem_1fr] items-center gap-4 rounded-2xl border border-white/10 bg-[#221c17] px-4"
        >
          <span className="font-mono text-lg text-[#e0a45a]">{String(index + 1).padStart(2, '0')}</span>
          <span className="font-display text-2xl leading-tight">{item.title}</span>
          <span className="text-xl leading-snug text-[#e4d8c8]">{item.text}</span>
        </li>
      ))}
    </ol>
  )
}

function Col({
  tone,
  kicker,
  name,
  lines,
}: {
  tone: 'ink' | 'brass'
  kicker: string
  name: string
  lines: string[]
}) {
  const color = tone === 'ink' ? ink : brass
  return (
    <article
      className="flex h-full flex-col rounded-3xl border bg-[#221c17] p-4"
      style={{ borderColor: `${color}55` }}
    >
      <p className="font-mono text-sm" style={{ color }}>
        {kicker}
      </p>
      <p className={`${tone === 'ink' ? 'font-display' : 'font-brief'} mt-1 text-4xl leading-none`}>{name}</p>
      <ul className="mt-3 flex min-h-0 flex-1 flex-col gap-2">
        {lines.map((line) => (
          <li key={line} className="flex flex-1 items-center rounded-xl bg-black/25 px-3 text-lg leading-snug">
            {line}
          </li>
        ))}
      </ul>
    </article>
  )
}

function Split({ left, right }: { left: ReactNode; right: ReactNode }) {
  return (
    <div className="mt-3 grid min-h-0 flex-1 grid-cols-[1fr_auto_1fr] gap-3">
      <div className="pair-left min-h-0">{left}</div>
      <div className="pair-seam w-px" style={{ background: 'linear-gradient(#9ec4d4, #e0a45a)' }} />
      <div className="pair-right min-h-0">{right}</div>
    </div>
  )
}

export const pairDeck: DeckDefinition = {
  slug: 'speranskiy-arakcheev',
  title: 'Два антагониста: М. М. Сперанский и А. А. Аракчеев',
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
          <div className="grid min-h-0 flex-1 grid-cols-[1fr_auto_1fr] gap-3">
            <div className="pair-left flex h-full flex-col rounded-3xl border border-[#9ec4d4]/40 bg-[#221c17] p-5">
              <p className="font-mono text-sm" style={{ color: ink }}>
                закон · 1772–1839
              </p>
              <p className="font-display mt-1 text-5xl leading-none">Сперанский</p>
              <ul className="mt-3 flex min-h-0 flex-1 flex-col gap-2">
                {[
                  'Сын сельского священника. Фамилию даёт семинария.',
                  'Пишет учреждение, которое должно пережить государя.',
                  'Кончает Сводом законов, а не конституцией.',
                ].map((line) => (
                  <li key={line} className="flex flex-1 items-center rounded-xl bg-black/25 px-3 text-lg leading-snug">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div className="pair-seam w-px" style={{ background: 'linear-gradient(#9ec4d4, #e0a45a)' }} />
            <div className="pair-right flex h-full flex-col rounded-3xl border border-[#e0a45a]/40 bg-[#221c17] p-5">
              <p className="font-mono text-sm" style={{ color: brass }}>
                исполнение · 1769–1834
              </p>
              <p className="font-brief mt-1 text-5xl leading-none">Аракчеев</p>
              <ul className="mt-3 flex min-h-0 flex-1 flex-col gap-2">
                {[
                  'Бедный новгородский дворянин. Дверь — артиллерия.',
                  'Доводит приказ государя до последней роты.',
                  'Девиз герба: «Без лести предан».',
                ].map((line) => (
                  <li key={line} className="flex flex-1 items-center rounded-xl bg-black/25 px-3 text-lg leading-snug">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-3 flex items-end justify-between border-t border-white/15 pt-3">
            <div>
              <p className="text-2xl">Кочергин Александр Сергеевич</p>
              <p className="font-mono text-lg" style={{ color: brass }}>
                группа ММ-26-1
              </p>
            </div>
            <p className="max-w-xl text-right text-xl leading-snug text-[#e4d8c8]">
              Оба служат Александру I. 17 марта 1812 года высылают Сперанского.
            </p>
          </div>
        </Frame>
      ),
    },
    {
      id: 'thesis',
      ...speak('thesis'),
      content: (
        <Frame>
          <Kicker>01 · рамка</Kicker>
          <H>Разные должности, не перепалка</H>
          <Rows
            items={[
              { title: 'Не дуэль', text: 'Они почти не спорят публично. Они предлагают Александру разное устройство дела.' },
              { title: 'Сперанский', text: 'Совет, экзамен, свод. Государство не должно держаться на настроении одного человека.' },
              { title: 'Аракчеев', text: 'Пушка, рапорт, поселение. Приказ доходит без остатка и без разговора.' },
              { title: '1808–1812', text: 'Оба стоят рядом. Потом царь высылает того, кого не принимает двор.' },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'origins',
      ...speak('origins'),
      content: (
        <Frame>
          <Kicker>02 · двери</Kicker>
          <H>Оба без большой родни. Двери разные</H>
          <Split
            left={
              <Col
                tone="ink"
                kicker="1 января 1772"
                name="Черкутино"
                lines={[
                  'Отец — сельский священник. Фамилию даёт семинария: «надеяться».',
                  'Владимир, потом Александро-Невская семинария. Учитель, не гвардеец.',
                  'В службу входит через канцелярию. Доказывает себя текстом.',
                ]}
              />
            }
            right={
              <Col
                tone="brass"
                kicker="23 сентября 1769"
                name="Гарусово"
                lines={[
                  'Небогатый новгородский дворянин. Дворянство есть, денег нет.',
                  'Кадетский корпус артиллерии. Дальше Гатчина и войска Павла.',
                  'Доказывает себя командой и точностью, не бумагой.',
                ]}
              />
            }
          />
        </Frame>
      ),
    },
    {
      id: 'paths',
      ...speak('paths'),
      content: (
        <Frame>
          <Kicker>03 · хозяева</Kicker>
          <H>Один идёт от Кочубея, другой от Павла</H>
          <Split
            left={
              <Col
                tone="ink"
                kicker="штатская лестница"
                name="Сперанский"
                lines={[
                  'Куракин, затем с 1802 года министерство Кочубея.',
                  'С 1808-го — ближайший советник Александра, статс-секретарь.',
                  'Для родовитого двора обида уже в этом: попович пишет законы.',
                ]}
              />
            }
            right={
              <Col
                tone="brass"
                kicker="гатчинская лестница"
                name="Аракчеев"
                lines={[
                  '1797 — барон, 1799 — граф. И павловская опала в том же году.',
                  'Александр возвращает его в 1803-м: инспектор всей артиллерии.',
                  'Девиз герба: «Без лести предан». Двор читает это как угрозу.',
                ]}
              />
            }
          />
        </Frame>
      ),
    },
    {
      id: 'plan',
      ...speak('plan'),
      content: (
        <Frame>
          <Kicker>04 · текст 1809 года</Kicker>
          <H>1809 год. План есть. Целиком его не берут</H>
          <Rows
            items={[
              { title: 'Введение', text: 'Конец 1809-го. Закон выше личного приказа. Император остаётся, рядом должны встать учреждения.' },
              { title: 'Совет', text: '1 января 1810 года Государственный совет открыт. Это кусок плана. Выборной думы нет.' },
              { title: 'Секретарь', text: 'Сперанский обслуживает совет, который заменил ему обещанное целое.' },
              { title: 'Налоги', text: 'Финансовый план 1810 года бьёт по карману. Он неудобен уже дважды: порядком и тягостью.' },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'exam',
      ...speak('exam'),
      content: (
        <Frame>
          <Kicker>05 · сословный нерв</Kicker>
          <H>Экзамен на чин двор не прощает</H>
          <Rows
            items={[
              { title: '6 августа', text: '1809. На асессора и статского советника нужен аттестат или экзамен, не только порода.' },
              { title: 'Карамзин', text: '1811, Тверь, «Записка о древней и новой России». Удар по спешке реформ, не донос Аракчеева.' },
              { title: 'Кодекс', text: 'Сперанский знает Наполеона-законодателя. Из учёбы делают подозрение в измене.' },
              { title: 'Причина', text: 'Александр не держит человека, против которого сошлись родовитые и историограф.' },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'artillery',
      ...speak('artillery'),
      content: (
        <Frame>
          <Kicker>06 · ремесло графа</Kicker>
          <H>До поселений Аракчеев собирает пушки</H>
          <Rows
            items={[
              { title: '1805', text: 'Система артиллерии: организация и единообразие. Это его настоящая постройка.' },
              { title: '1808–1810', text: 'Военный министр. В 1810-м министерство берёт Барклай. Это уход с поста, не опала.' },
              { title: '1812', text: 'Пушки той реформы выдерживают войну. Сам он Бородином не командует.' },
              { title: 'Ремесло', text: 'Сперанский хочет, чтобы правило пережило человека. Аракчеев — чтобы человек не правил правила.' },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'break',
      ...speak('break'),
      content: (
        <Frame>
          <Kicker>07 · развилка</Kicker>
          <H>17 марта 1812. Царь выбирает, кого выслать</H>
          <Split
            left={
              <Col
                tone="ink"
                kicker="высылка"
                name="Пермь"
                lines={[
                  '17 марта — разговор. Сперанского отправляют в Нижний Новгород.',
                  'Осенью 1812-го переводят дальше, в Пермь.',
                  'Ум ещё нужен. Фигура при дворе стала дороже пользы.',
                ]}
              />
            }
            right={
              <Col
                tone="brass"
                kicker="при особе"
                name="Доклад"
                lines={[
                  'Аракчеев в эту весну никуда не едет.',
                  'Через него идут ополчение, снабжение, доклад.',
                  'Он не полководец кампании. Он человек без лишнего вопроса.',
                ]}
              />
            }
          />
        </Frame>
      ),
    },
    {
      id: 'built',
      ...speak('built'),
      content: (
        <Frame>
          <Kicker>08 · две постройки</Kicker>
          <H>Сибирь и Чугуев подписаны одним царём</H>
          <Split
            left={
              <Col
                tone="ink"
                kicker="1816–1822"
                name="Сибирь"
                lines={[
                  '1816 — Пенза. 1819 — генерал-губернатор Сибири.',
                  '1822: учреждение для сибирских губерний. Империей перестают править как мешком.',
                  'Он упорядочивает власть. Основания её не отменяет.',
                ]}
              />
            }
            right={
              <Col
                tone="brass"
                kicker="1810 / 1816"
                name="Поселения"
                lines={[
                  'Проба в Могилёвской губернии, широкая сеть с 1816-го.',
                  'Солдат должен сам кормить армию. На земле это устав и муштра.',
                  'Чугуев, лето 1819. Бунт подавлен шпицрутенами. Сеть не свёрнута.',
                ]}
              />
            }
          />
        </Frame>
      ),
    },
    {
      id: 'tsar',
      ...speak('tsar'),
      content: (
        <Frame>
          <Kicker>09 · чья подпись</Kicker>
          <H>Поселения и отставку подписывает Александр</H>
          <Rows
            items={[
              { title: 'Две славы', text: 'Царь хочет и имя реформатора, и покой самодержца. Бумагу даёт один, ежедневный покой — другой.' },
              { title: 'После 1812', text: 'Побеждает исполнение: оно не требует отдать часть воли.' },
              { title: 'Укор', text: 'Сперанский даже в ссылке напоминает о плане 1809 года. Аракчеев не напоминает.' },
              { title: 'Имя', text: 'Современники зовут поздние годы аракчеевщиной. Приказы его. Содержание приказов царское.' },
            ]}
          />
        </Frame>
      ),
    },
    {
      id: 'after',
      ...speak('after'),
      content: (
        <Frame>
          <Kicker>10 · без Александра</Kicker>
          <H>Свод законов, 1832. Смерть в Грузине, 1834</H>
          <Split
            left={
              <Col
                tone="ink"
                kicker="при Николае"
                name="Свод"
                lines={[
                  'Комитет 6 декабря 1826 года. Потом кодификация, не конституция.',
                  '1830 — Полное собрание законов. 1832 — Свод законов.',
                  '1 января 1839 — граф. 11 февраля — смерть в Петербурге.',
                ]}
              />
            }
            right={
              <Col
                tone="brass"
                kicker="Грузино"
                name="Надлом"
                lines={[
                  '10 сентября 1825-го дворовые убивают Минкину. Граф устава ломается.',
                  'Николай убирает его от поселений. Совет оставляет.',
                  '21 апреля 1834 года умирает в Грузине. Машина без Александра пуста.',
                ]}
              />
            }
          />
        </Frame>
      ),
    },
    {
      id: 'conclusions',
      ...speak('conclusions'),
      content: (
        <Frame>
          <Kicker>11 · итог</Kicker>
          <H>Пять положений</H>
          <Rows
            items={[
              { title: 'Посты', text: 'В 1808–1812 годах один статс-секретарь, другой военный министр. Тяжбы между ними нет.' },
              { title: 'Двери', text: 'Семинария и проект против гатчинской муштры и девиза «без лести предан».' },
              { title: '1812', text: 'План и экзамен обрывает двор, Карамзин и отказ царя отдать волю. Высылают Сперанского.' },
              { title: 'Постройки', text: 'Сибирь и Свод нельзя вычеркнуть. Артиллерию 1805-го тоже. Цена Аракчеева — поселения.' },
              { title: 'После', text: '1830 и 1832 — Полное собрание и Свод. Аракчеева снимают с поселений в 1826-м, смерть в Грузине в 1834-м.' },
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
          <Kicker>12 · источники</Kicker>
          <H>Литература</H>
          <ul className="pair-rise mt-3 grid min-h-0 flex-1 grid-cols-2 grid-rows-5 gap-x-8 text-lg leading-snug text-[#e4d8c8]">
            {[
              'Корф М. А. Жизнь графа Сперанского. СПб., 1861.',
              'Томсинов В. А. Сперанский. М., 2006.',
              'Томсинов В. А. Аракчеев. М., 2003.',
              'Мироненко С. В. Самодержавие и реформы. М., 1989.',
              'Сперанский М. М. Введение к уложению государственных законов. 1809.',
              'Указ об экзаменах на чин. 6 августа 1809.',
              'Учреждение Государственного совета. 1 января 1810.',
              'Учреждение для управления сибирских губерний. 1822.',
              'Положения о военных поселениях. 1816–1817.',
              'Полное собрание законов. 1830. Свод законов. 1832.',
            ].map((line) => (
              <li key={line} className="flex items-center border-t border-white/15">
                {line}
              </li>
            ))}
          </ul>
        </Frame>
      ),
    },
  ],
}
