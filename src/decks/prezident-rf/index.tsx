import type { ReactNode } from 'react'
import type { DeckDefinition } from '../../types'
import { presidentTalk } from './talk'

const bg = '#0b1323'
const gold = '#d8b26a'

/** Фирменный титульный слайд Санкт-Петербургского горного университета (из шаблона PPTX). */
function GornyTitleSlide() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-white text-[#102536]">
      {/* Верхний блок: герб и название вуза */}
      <div className="flex flex-col items-center px-10 pt-4 text-center">
        <img
          src="/prezident-rf/gorny/image1.png"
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

      {/* Средняя фирменная полоса: блок #104862 + коллаж фото Горного */}
      <div className="grid h-[34%] w-full grid-cols-[24.5%_1fr] overflow-hidden border-y-2 border-[#104862]/20">
        <div className="flex flex-col justify-center bg-[#104862] px-7 text-white">
          <p className="font-mono text-xs tracking-[0.18em] text-[#d8b26a] uppercase">
            Основы российской государственности
          </p>
          <p className="mt-2 text-lg leading-snug font-medium text-white/90">
            Доклад по курсу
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
            alt="Нефтегазовый профиль"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Тема, автор и город/год */}
      <div className="flex flex-col justify-between px-12 pb-5">
        <div className="border-l-4 border-[#104862] pl-6">
          <h1 className="text-4xl leading-tight font-bold tracking-tight text-[#104862] sm:text-5xl">
            Президент Российской Федерации и его полномочия
          </h1>
          <p className="mt-3 text-xl font-medium text-[#2c4457]">
            Выполнил: Кочергин Александр, ММ-26-1 (ТОА-26-1), ИБИО
          </p>
        </div>
        <p className="mt-4 text-center text-lg font-medium text-[#104862]">
          г. Санкт-Петербург, 2026
        </p>
      </div>
    </div>
  )
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative h-full w-full overflow-hidden text-[#f4f6fa]"
      style={{
        background: `radial-gradient(ellipse 70% 50% at 88% 8%, rgb(216 178 106 / 0.12), transparent 60%), radial-gradient(ellipse 55% 45% at 12% 95%, rgb(58 104 176 / 0.14), transparent 55%), ${bg}`,
      }}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1.5" style={{ background: gold }} />
      <div className="relative flex h-full flex-col px-10 py-6 sm:px-12 sm:py-7">{children}</div>
    </div>
  )
}

function Kicker({ children }: { children: ReactNode }) {
  return <p className="font-mono text-sm tracking-wide text-[#d8b26a] sm:text-base">{children}</p>
}

function H({ children }: { children: ReactNode }) {
  return (
    <h1 className="font-display mt-1 max-w-5xl text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
      {children}
    </h1>
  )
}

function Rows({ items }: { items: { n?: string; title: string; text: string }[] }) {
  return (
    <ol className="mt-4 flex min-h-0 flex-1 flex-col gap-3">
      {items.map((item, i) => (
        <li
          key={item.title}
          className="grid flex-1 grid-cols-[3.5rem_14rem_1fr] items-center gap-4 rounded-2xl border border-[#d8b26a]/15 bg-[#121c31]/85 px-5"
        >
          <span className="font-mono text-lg text-[#d8b26a]">
            {item.n ?? String(i + 1).padStart(2, '0')}
          </span>
          <span className="font-display text-2xl leading-tight font-medium">{item.title}</span>
          <span className="text-xl leading-snug text-[#c8d3e6]">{item.text}</span>
        </li>
      ))}
    </ol>
  )
}

function PhotoCard({
  src,
  alt,
  caption,
}: {
  src: string
  alt: string
  caption: string
}) {
  return (
    <figure className="relative h-full overflow-hidden rounded-3xl border border-[#d8b26a]/25 bg-[#080f1d]">
      <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070d18]/95 via-[#070d18]/50 to-transparent" />
      <figcaption className="absolute right-4 bottom-3 left-4 font-mono text-xs tracking-wide text-[#e5d2a7]">
        {caption}
      </figcaption>
    </figure>
  )
}

const speak = (key: keyof typeof presidentTalk) => ({
  noteTitle: presidentTalk[key].noteTitle,
  notes: presidentTalk[key].notes,
})

export const presidentDeck: DeckDefinition = {
  slug: 'prezident-rf',
  title: 'Президент Российской Федерации и его полномочия',
  date: '2026-11-30',
  aspect: '16:9',
  theme: 'state-seal',
  subjectId: 'statehood',
  description:
    'Основы российской государственности · Кочергин А. С. · ММ-26-1 · доклад 10–12 минут',
  slides: [
    // 1. Титул (из шаблона Горного)
    {
      id: 'title',
      ...speak('title'),
      content: <GornyTitleSlide />,
    },

    // 2. Введение
    {
      id: 'intro',
      ...speak('intro'),
      content: (
        <Frame>
          <Kicker>Введение · глава 4 Конституции РФ</Kicker>
          <H>Место Президента в системе власти</H>
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-[1.15fr_0.85fr] gap-6">
            <div className="flex flex-col gap-3">
              {[
                ['1991 / 1993', 'Институт учреждён в 1991 году; действующая модель закреплена Конституцией РФ от 12 декабря 1993 года (с поправками 2020 года).'],
                ['Статья 10', 'Государственная власть разделена на законодательную, исполнительную и судебную.'],
                ['Роль главы', 'Президент не входит ни в одну из трёх ветвей — он обеспечивает их согласованное функционирование и взаимодействие.'],
                ['Цель доклада', 'Разобрать статус, порядок избрания, полномочия по ветвям власти, правовые акты и процедуру прекращения полномочий.'],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex flex-1 flex-col justify-center rounded-2xl border border-[#d8b26a]/15 bg-[#121c31]/85 px-5"
                >
                  <p className="font-mono text-sm text-[#d8b26a]">{k}</p>
                  <p className="mt-1 text-xl leading-snug text-[#dce4f2]">{v}</p>
                </div>
              ))}
            </div>
            <PhotoCard
              src="/prezident-rf/kremlin.jpg"
              alt="Большой Кремлёвский дворец, Москва"
              caption="Большой Кремлёвский дворец · Москва · Wikimedia Commons"
            />
          </div>
        </Frame>
      ),
    },

    // 3. Тема 1: Конституционно-правовой статус
    {
      id: 'status',
      ...speak('status'),
      content: (
        <Frame>
          <Kicker>1 · статья 80 Конституции РФ</Kicker>
          <H>1. Конституционно-правовой статус</H>
          <Rows
            items={[
              { n: 'ч. 1', title: 'Глава государства', text: 'Высшее должностное лицо, представляющее единство государственной власти Российской Федерации.' },
              { n: 'ч. 2', title: 'Гарант Конституции', text: 'Гарантирует соблюдение Конституции, прав и свобод человека и гражданина, принимает меры по охране суверенитета.' },
              { n: 'ч. 2', title: 'Согласование властей', text: 'Обеспечивает согласованное функционирование органов публичной власти и поддерживает гражданский мир.' },
              { n: 'ч. 3', title: 'Курс политики', text: 'Определяет основные направления внутренней и внешней политики государства в рамках Конституции и законов.' },
              { n: 'ч. 4', title: 'Представительство', text: 'Представляет Российскую Федерацию внутри страны и в международных отношениях.' },
            ]}
          />
        </Frame>
      ),
    },

    // 4. Тема 2: Избрание и требования
    {
      id: 'election',
      ...speak('election'),
      content: (
        <Frame>
          <Kicker>2 · статьи 81–82 Конституции РФ · ФЗ № 19-ФЗ</Kicker>
          <H>2. Порядок избрания и требования к кандидату</H>
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-3 gap-5">
            {(
              [
                [
                  'Выборы',
                  'ст. 81 ч. 1',
                  [
                    'Всеобщее, равное и прямое избирательное право при тайном голосовании.',
                    'Срок полномочий — 6 лет (с поправки 2008 года; ранее 4 года).',
                    'Одно и то же лицо не может занимать должность более двух сроков.',
                  ],
                ],
                [
                  'Требования',
                  'ред. 2020 года',
                  [
                    'Гражданин РФ не моложе 35 лет.',
                    'Постоянное проживание в РФ не менее 25 лет.',
                    'Отсутствие иностранного гражданства, ВНЖ и счетов в зарубежных банках.',
                  ],
                ],
                [
                  'Вступление',
                  'ст. 82',
                  [
                    'Принесение присяги народу при вступлении в должность.',
                    'Присутствуют сенаторы, депутаты Госдумы и судьи Конституционного Суда.',
                    'Полномочия начинаются с момента принесения присяги.',
                  ],
                ],
              ] as const
            ).map(([title, badge, lines]) => (
              <article
                key={title}
                className="flex flex-col rounded-3xl border border-[#d8b26a]/20 bg-[#121c31]/85 p-5"
              >
                <p className="font-mono text-xs tracking-wide text-[#d8b26a]">{badge}</p>
                <p className="font-display mt-1 text-3xl font-semibold">{title}</p>
                <ul className="mt-4 flex flex-1 flex-col gap-2.5">
                  {lines.map((line) => (
                    <li
                      key={line}
                      className="flex flex-1 items-center rounded-xl bg-[#091020]/70 px-3.5 text-lg leading-snug text-[#d4deef]"
                    >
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

    // 5. Тема 3: Исполнительная власть
    {
      id: 'executive',
      ...speak('executive'),
      content: (
        <Frame>
          <Kicker>3 · статьи 83, 110–112, 115–117 Конституции РФ</Kicker>
          <H>3. Полномочия в исполнительной власти</H>
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-[1.15fr_0.85fr] gap-6">
            <div className="flex flex-col gap-3">
              {[
                ['Общее руководство', 'С 2020 года (ст. 110) Правительство РФ осуществляет исполнительную власть под общим руководством Президента.'],
                ['Назначение кадров', 'Назначает Председателя Правительства и гражданских министров после утверждения Госдумой; силовой блок — после консультаций с Советом Федерации.'],
                ['Контроль актов', 'Вправе председательствовать на заседаниях Правительства и отменять его акты при противоречии Конституции, законам или указам (ст. 115).'],
                ['Отставка', 'Принимает решение об отставке Правительства либо освобождает от должности отдельных министров.'],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex flex-1 flex-col justify-center rounded-2xl border border-[#d8b26a]/15 bg-[#121c31]/85 px-5"
                >
                  <p className="font-display text-2xl text-[#d8b26a]">{k}</p>
                  <p className="mt-1 text-lg leading-snug text-[#dce4f2]">{v}</p>
                </div>
              ))}
            </div>
            <PhotoCard
              src="/prezident-rf/whitehouse.jpg"
              alt="Дом Правительства Российской Федерации"
              caption="Дом Правительства РФ · Москва · Wikimedia Commons"
            />
          </div>
        </Frame>
      ),
    },

    // 6. Тема 4: Федеральное Собрание
    {
      id: 'legislature',
      ...speak('legislature'),
      content: (
        <Frame>
          <Kicker>4 · статьи 84, 107, 109, 111 Конституции РФ</Kicker>
          <H>4. Взаимодействие с Федеральным Собранием</H>
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-[0.85fr_1.15fr] gap-6">
            <PhotoCard
              src="/prezident-rf/duma.jpg"
              alt="Здание Государственной Думы РФ"
              caption="Государственная Дума РФ · Охотный Ряд · Wikimedia Commons"
            />
            <div className="flex flex-col gap-3">
              {[
                ['Выборы и роспуск', 'Назначает выборы Госдумы и может распустить её в случаях, прямо указанных в ст. 111 и 117 Конституции (с запретами по ст. 109).'],
                ['Законодательный процесс', 'Вносит законопроекты в Госдуму; в течение 14 дней подписывает и обнародует федеральный закон либо отклоняет его.'],
                ['Отлагательное вето', 'Отклонённый закон парламент может принять повторно только большинством не менее 2/3 голосов в обеих палатах (ст. 107).'],
                ['Ежегодное послание', 'Обращается к Федеральному Собранию с посланием о положении в стране и основных направлениях политики (ст. 84).'],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex flex-1 flex-col justify-center rounded-2xl border border-[#d8b26a]/15 bg-[#121c31]/85 px-5"
                >
                  <p className="font-display text-2xl text-[#d8b26a]">{k}</p>
                  <p className="mt-1 text-lg leading-snug text-[#dce4f2]">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </Frame>
      ),
    },

    // 7. Тема 5: Судебная власть и прокуратура
    {
      id: 'judiciary',
      ...speak('judiciary'),
      content: (
        <Frame>
          <Kicker>5 · статьи 83, 89, 128, 129 Конституции РФ</Kicker>
          <H>5. Судебная власть и прокуратура</H>
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-[1.15fr_0.85fr] gap-6">
            <div className="flex flex-col gap-3">
              {[
                ['Высшие суды', 'Представляет Совету Федерации кандидатуры судей Конституционного Суда и Верховного Суда РФ (ст. 128).'],
                ['Федеральные суды', 'Назначает судей других федеральных судов в порядке, установленном федеральным законом.'],
                ['Прокуратура', 'Назначает и освобождает Генерального прокурора РФ и прокуроров субъектов после консультаций с Советом Федерации (ст. 129).'],
                ['Помилование', 'Осуществляет помилование конкретных осуждённых лиц (ст. 89), в отличие от амнистии, которую объявляет Госдума.'],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex flex-1 flex-col justify-center rounded-2xl border border-[#d8b26a]/15 bg-[#121c31]/85 px-5"
                >
                  <p className="font-display text-2xl text-[#d8b26a]">{k}</p>
                  <p className="mt-1 text-lg leading-snug text-[#dce4f2]">{v}</p>
                </div>
              ))}
            </div>
            <PhotoCard
              src="/prezident-rf/ksrf.jpg"
              alt="Здание Сената и Синода — Конституционный Суд РФ, Санкт-Петербург"
              caption="Конституционный Суд РФ · Санкт-Петербург · Wikimedia Commons"
            />
          </div>
        </Frame>
      ),
    },

    // 8. Тема 6: Внешняя политика и оборона
    {
      id: 'defense',
      ...speak('defense'),
      content: (
        <Frame>
          <Kicker>6 · статьи 86–88 Конституции РФ</Kicker>
          <H>6. Внешняя политика, оборона и безопасность</H>
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-[0.85fr_1.15fr] gap-6">
            <PhotoCard
              src="/prezident-rf/senate.jpg"
              alt="Сенатский дворец Московского Кремля"
              caption="Сенатский дворец · рабочая резиденция · Wikimedia Commons"
            />
            <div className="flex flex-col gap-3">
              {[
                ['Внешняя политика', 'Руководит внешней политикой, ведёт переговоры, подписывает международные договоры и ратификационные грамоты (ст. 86).'],
                ['Главнокомандующий', 'Является Верховным Главнокомандующим ВС РФ, утверждает военную доктрину и назначает высшее командование (ст. 87).'],
                ['Совет Безопасности', 'Формирует и возглавляет Совет Безопасности РФ, статус которого определяется федеральным законом.'],
                ['Особые режимы', 'Вводит военное (ст. 87) и чрезвычайное положение (ст. 88) с незамедлительным сообщением палатам; указы утверждает Совет Федерации.'],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex flex-1 flex-col justify-center rounded-2xl border border-[#d8b26a]/15 bg-[#121c31]/85 px-5"
                >
                  <p className="font-display text-2xl text-[#d8b26a]">{k}</p>
                  <p className="mt-1 text-lg leading-snug text-[#dce4f2]">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </Frame>
      ),
    },

    // 9. Тема 7: Правовые акты и органы при Президенте
    {
      id: 'acts',
      ...speak('acts'),
      content: (
        <Frame>
          <Kicker>7 · статьи 83 и 90 Конституции РФ</Kicker>
          <H>7. Правовые акты и вспомогательные органы</H>
          <Rows
            items={[
              { n: 'ст. 90', title: 'Указы', text: 'Нормативные и индивидуальные акты, обязательные для исполнения на всей территории Российской Федерации.' },
              { n: 'ст. 90', title: 'Распоряжения', text: 'Оперативные и организационные акты по текущим вопросам деятельности главы государства.' },
              { n: 'ч. 3', title: 'Предел действия', text: 'Указы и распоряжения не должны противоречить Конституции РФ и федеральным законам.' },
              { n: 'ст. 83', title: 'Администрация и полпреды', text: 'Формирует Администрацию Президента и назначает полномочных представителей в федеральных округах и палатах.' },
              { n: '2020', title: 'Государственный Совет', text: 'Закреплён в Конституции в 2020 году для согласованного взаимодействия органов публичной власти.' },
            ]}
          />
        </Frame>
      ),
    },

    // 10. Тема 8: Неприкосновенность и прекращение полномочий
    {
      id: 'termination',
      ...speak('termination'),
      content: (
        <Frame>
          <Kicker>8 · статьи 91–93 Конституции РФ</Kicker>
          <H>8. Неприкосновенность и прекращение полномочий</H>
          <Rows
            items={[
              { n: 'ст. 91', title: 'Неприкосновенность', text: 'Распространяется на действующего Президента, а с 2020 года (ст. 92.1) — и на прекратившего исполнение полномочий.' },
              { n: 'ст. 92', title: 'Досрочное прекращение', text: 'Три основания: отставка, стойкая неспособность по состоянию здоровья или отрешение от должности.' },
              { n: 'ст. 92', title: 'Временное исполнение', text: 'Обязанности переходят Председателю Правительства — без права роспуска Думы, референдума и поправок к Конституции.' },
              { n: 'ст. 93', title: 'Импичмент (этапы)', text: 'Госдума (2/3) → заключение Верховного Суда → проверка Конституционного Суда → решение Совета Федерации (2/3 за 3 месяца).' },
            ]}
          />
        </Frame>
      ),
    },

    // 11. Заключение
    {
      id: 'conclusions',
      ...speak('conclusions'),
      content: (
        <Frame>
          <Kicker>Заключение</Kicker>
          <H>Основные выводы</H>
          <Rows
            items={[
              { title: 'Над ветвями власти', text: 'По главе 4 Конституции 1993 года Президент — глава государства и гарант Конституции, обеспечивающий согласованную работу властей.' },
              { title: 'Опора на исполнительную', text: 'После поправок 2020 года Президент осуществляет общее руководство Правительством и назначает силовой блок после консультаций с Советом Федерации.' },
              { title: 'Сдержки и противовесы', text: 'Вето преодолевается 2/3 голосов обеих палат, указы подчинены законам, а особые режимы утверждает Совет Федерации.' },
              { title: 'Устойчивость института', text: 'Жёсткие требования к кандидату (35 лет, 25 лет проживания) и процедура ст. 92–93 обеспечивают преемственность государственной власти.' },
            ]}
          />
        </Frame>
      ),
    },

    // 12. Список литературы
    {
      id: 'sources',
      ...speak('sources'),
      content: (
        <Frame>
          <Kicker>Список литературы</Kicker>
          <H>Нормативные акты и учебники</H>
          <ul className="mt-4 flex min-h-0 flex-1 flex-col justify-between text-xl leading-snug text-[#dce4f2]">
            {[
              'Конституция Российской Федерации (принята всенародным голосованием 12.12.1993, с изм. от 01.07.2020). Глава 4 (ст. 80–93).',
              'Федеральный закон от 10.01.2003 № 19-ФЗ «О выборах Президента Российской Федерации».',
              'Федеральный конституционный закон от 06.11.2020 № 4-ФКЗ «О Правительстве Российской Федерации».',
              'Авакьян С. А. Конституционное право России: учебный курс в 2 т. — М.: Норма, 2021.',
              'Баглай М. В. Конституционное право Российской Федерации: учебник. — М.: Норма, 2022.',
              'Козлова Е. И., Кутафин О. Е. Конституционное право России: учебник. — М.: Проспект, 2020.',
            ].map((line) => (
              <li key={line} className="flex flex-1 items-center border-t border-[#d8b26a]/20 py-2">
                {line}
              </li>
            ))}
          </ul>
        </Frame>
      ),
    },

    // 13. Титул (продублированный первый слайд, как требует преподаватель)
    {
      id: 'title-end',
      ...speak('titleEnd'),
      content: <GornyTitleSlide />,
    },
  ],
}
