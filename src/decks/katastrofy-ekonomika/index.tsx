import type { ReactNode } from 'react'
import type { DeckDefinition } from '../../types'
import { disasterTalk } from './talk'

const theme = 'loss-ledger' as const

function speak(id: keyof typeof disasterTalk) {
  const entry = disasterTalk[id]
  return { noteTitle: entry.title, notes: entry.notes }
}

function Frame({ children, flush = false }: { children: ReactNode; flush?: boolean }) {
  return (
    <div
      className={`relative flex h-full flex-col overflow-hidden bg-[#121916] text-[#f3efe4] ${flush ? '' : 'px-10 py-8 sm:px-12 sm:py-9'}`}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1.5 bg-[#ff5a3c]" />
      {children}
    </div>
  )
}

function Shot({
  src,
  alt,
  className = '',
}: {
  src: string
  alt: string
  className?: string
}) {
  return <img src={src} alt={alt} className={`w-full object-cover ${className || 'h-full'}`} />
}

function Kicker({ children }: { children: ReactNode }) {
  return <p className="font-mono text-sm tracking-wide text-[#ff5a3c] sm:text-base">{children}</p>
}

function H({ children }: { children: ReactNode }) {
  return (
    <h1 className="font-brief mt-2 max-w-5xl text-[2.6rem] leading-[1.05] font-medium tracking-tight sm:text-5xl">
      {children}
    </h1>
  )
}

function Card({
  kicker,
  title,
  text,
}: {
  kicker: string
  title: string
  text: string
}) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#1a221c] p-5">
      <p className="font-mono text-sm text-[#ff5a3c]">{kicker}</p>
      <p className="font-brief mt-3 text-3xl leading-tight text-[#f3efe4]">{title}</p>
      <p className="mt-3 text-xl leading-snug text-[#c9c2b2]">{text}</p>
    </div>
  )
}

function Stat({ value, label, source }: { value: string; label: string; source: string }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#1a221c] px-5 py-5">
      <p className="font-brief text-5xl leading-none text-[#ff5a3c] sm:text-6xl">{value}</p>
      <p className="mt-3 text-xl leading-snug text-[#f3efe4]">{label}</p>
      <p className="mt-auto pt-6 font-mono text-sm text-[#8f988c]">{source}</p>
    </div>
  )
}

export const disasterDeck: DeckDefinition = {
  slug: 'ekonomika-katastrof',
  title: 'Экономика природно-техногенных катастроф',
  date: '2026-11-24',
  aspect: '16:9',
  theme,
  description: 'Тимкина М. И. · НТ-26-4 · доклад 10–12 минут',
  slides: [
    {
      id: 'title',
      ...speak('title'),
      content: (
        <Frame flush>
          <div className="grid h-full grid-cols-[1.12fr_0.88fr]">
            <div className="flex flex-col justify-between px-12 py-9">
              <div>
                <Kicker>доклад · 10–12 минут</Kicker>
                <h1 className="font-brief mt-4 max-w-xl text-6xl leading-[0.98] font-medium tracking-tight">
                  Экономические
                  <span className="mt-2 block text-[#c9c2b2]">последствия</span>
                </h1>
                <p className="mt-5 max-w-lg text-2xl leading-snug text-[#f3efe4]">
                  глобальных природно-техногенных катастроф
                </p>
                <p className="font-brief mt-6 max-w-lg text-3xl leading-snug text-[#ff5a3c]">
                  Стихия ломает технику. Техника останавливает экономику.
                </p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <p className="text-2xl">Тимкина Мария Ивановна</p>
                <p className="mt-1 font-mono text-lg text-[#ff5a3c]">группа НТ-26-4</p>
              </div>
            </div>
            <div className="relative h-full overflow-hidden">
              <Shot src="/katastrofy/coast.jpg" alt="Ночной берег и портовые краны" className="h-full" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#121916] via-[#121916]/20 to-transparent" />
              <p className="absolute right-4 bottom-4 font-mono text-xs text-white/70">иллюстрация</p>
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'define',
      ...speak('define'),
      content: (
        <Frame>
          <div className="pl-3">
            <Kicker>01 · определение</Kicker>
            <H>Не стихия и не «просто авария»</H>
          </div>
          <div className="mt-6 grid flex-1 grid-cols-3 gap-4 pl-3">
            <Card
              kicker="Natech"
              title="Стихия запускает аварию"
              text="Цунами гасит охлаждение АЭС. Паводок топит нефтехранилище. Ураган рвёт химическую площадку."
            />
            <Card
              kicker="Широкий контур"
              title="Удар по системе"
              text="Город, сеть, порт и энергетика превращают природный удар в остановку экономики."
            />
            <Card
              kicker="Хвост"
              title="Счёт длиннее дня"
              text="Отчуждение, переселение, простой и потеря дохода длятся годы после заголовка."
            />
          </div>
        </Frame>
      ),
    },
    {
      id: 'channels',
      ...speak('channels'),
      content: (
        <Frame>
          <div className="pl-3">
            <Kicker>02 · как считается ущерб</Kicker>
            <H>Шесть каналов, не одна цифра</H>
          </div>
          <ol className="mt-6 grid flex-1 grid-cols-3 gap-3 pl-3">
            {[
              ['01', 'Капитал', 'Жильё, заводы, порты, энергоблоки'],
              ['02', 'Выпуск', 'Завод уцелел, но стоит без света и людей'],
              ['03', 'Цепочки', 'Один узел гасит сборку на другом континенте'],
              ['04', 'Бюджет', 'Спасение, жильё, долг на восстановление'],
              ['05', 'Страхование', 'Нет полиса — удар целиком на семье и фирме'],
              ['06', 'Люди', 'Травмы, миграция, пропуск учёбы — долгий канал'],
            ].map(([n, t, d]) => (
              <li key={n} className="rounded-2xl border border-white/10 bg-[#1a221c] px-4 py-4">
                <p className="font-mono text-sm text-[#ff5a3c]">{n}</p>
                <p className="font-brief mt-2 text-2xl text-[#f3efe4]">{t}</p>
                <p className="mt-2 text-lg leading-snug text-[#c9c2b2]">{d}</p>
              </li>
            ))}
          </ol>
        </Frame>
      ),
    },
    {
      id: 'scale',
      ...speak('scale'),
      content: (
        <Frame>
          <div className="pl-3">
            <Kicker>03 · порядок величин</Kicker>
            <H>Сотни миллиардов в обычный год</H>
          </div>
          <div className="mt-6 grid flex-1 grid-cols-3 gap-4 pl-3">
            <Stat
              value="280"
              label="млрд долл. — экономические потери от стихийных бедствий за 2023 год"
              source="Swiss Re Institute, sigma"
            />
            <Stat
              value="108"
              label="млрд долл. из них было застраховано. Остальное заплатили люди, фирмы и бюджеты"
              source="Swiss Re, sigma 1/2024"
            />
            <Stat
              value="~200"
              label="млрд долл. в текущих ценах — ураган Катрина в базе миллиардных бедствий США"
              source="NOAA NCEI"
            />
          </div>
        </Frame>
      ),
    },
    {
      id: 'fukushima',
      ...speak('fukushima'),
      content: (
        <Frame>
          <div className="grid h-full grid-cols-[1.15fr_0.85fr] gap-8 pl-3">
            <div className="flex flex-col">
              <Kicker>04 · кейс</Kicker>
              <H>Япония, 11 марта 2011</H>
              <p className="mt-5 max-w-xl text-2xl leading-snug text-[#c9c2b2]">
                Землетрясение и цунами разрушили побережье и запустили аварию на АЭС «Фукусима-1».
                Локальный удар стал счётом для энергосистемы и мировых поставок.
              </p>
              <ul className="mt-6 space-y-3 text-xl text-[#f3efe4]">
                <li>Потеря охлаждения и многолетний вывод блоков</li>
                <li>Простой автокомпонентов и электроники</li>
                <li>Разворот энергобаланса после остановки атомного парка</li>
              </ul>
            </div>
            <div className="relative h-full overflow-hidden rounded-3xl border border-white/10">
              <Shot
                src="/katastrofy/plant.jpg"
                alt="Прибрежная станция за повреждённым волноломом"
                className="h-full"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#121916] via-[#121916]/80 to-transparent px-6 pt-16 pb-5">
                <p className="font-mono text-sm text-[#ff5a3c]">прямой ущерб · кабинет, 2011</p>
                <p className="font-brief mt-1 text-6xl leading-none">16,9</p>
                <p className="mt-1 text-xl">трлн иен · без радиации</p>
              </div>
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'cases',
      ...speak('cases'),
      content: (
        <Frame>
          <div className="pl-3">
            <Kicker>05 · два разных счёта</Kicker>
            <H>Прямой ущерб — нижняя граница</H>
          </div>
          <div className="mt-5 grid flex-1 grid-cols-2 gap-4 pl-3">
            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#1a221c]">
              <Shot src="/katastrofy/flood.jpg" alt="Затопленная ночная улица" className="min-h-0 flex-1" />
              <div className="p-5">
                <p className="font-mono text-sm text-[#ff5a3c]">США · 2005</p>
                <p className="font-brief mt-2 text-4xl">Катрина</p>
                <p className="mt-3 text-xl leading-snug text-[#c9c2b2]">
                  Ураган, прорыв защиты города и остановка добычи в заливе. NOAA: один из самых
                  дорогих эпизодов страны.
                </p>
              </div>
            </div>
            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#1a221c]">
              <Shot src="/katastrofy/quake.jpg" alt="Улица после землетрясения" className="min-h-0 flex-1" />
              <div className="p-5">
                <p className="font-mono text-sm text-[#ff5a3c]">Турция · 6 февраля 2023</p>
                <p className="font-brief mt-2 text-4xl">34 млрд долл.</p>
                <p className="mt-3 text-xl leading-snug text-[#c9c2b2]">
                  Прямой ущерб по оценке GRADE. Восстановление — нормы, жильё, школы и сети — стоит
                  заметно больше.
                </p>
              </div>
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'chernobyl',
      ...speak('chernobyl'),
      content: (
        <Frame>
          <div className="grid h-full min-h-0 flex-1 grid-cols-[0.78fr_1.22fr] items-stretch gap-8 pl-3">
            <div className="relative h-full overflow-hidden rounded-3xl border border-white/10">
              <Shot src="/katastrofy/road.jpg" alt="Пустая зимняя дорога" className="absolute inset-0 h-full" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#121916] to-transparent px-5 pt-16 pb-4">
                <Kicker>06 · длинный хвост</Kicker>
                <p className="font-brief mt-2 text-3xl leading-tight">Год аварии — не весь счёт</p>
              </div>
            </div>
            <div className="flex flex-col justify-center space-y-4">
              {[
                ['Зона', 'Земля, которая не возвращается в обычный хозяйственный оборот'],
                ['Люди', 'Переселение, ограничения села, медицинское наблюдение'],
                ['Энергия', 'Замещение выпавшей генерации и цена этой замены'],
                ['Учёт', 'Оценки полной суммы расходятся: в них разный набор хвостов'],
              ].map(([t, d]) => (
                <div key={t} className="border-t border-white/10 pt-3">
                  <p className="font-brief text-2xl text-[#ff5a3c]">{t}</p>
                  <p className="mt-1 text-xl text-[#f3efe4]">{d}</p>
                </div>
              ))}
              <p className="font-mono text-sm text-[#8f988c]">
                Chernobyl Forum / IAEA, Chernobyl’s Legacy, 2005
              </p>
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'gap',
      ...speak('gap'),
      content: (
        <Frame>
          <div className="pl-3">
            <Kicker>07 · кто платит</Kicker>
            <H>Застрахована меньшая часть удара</H>
          </div>
          <div className="mt-8 grid flex-1 grid-cols-[1.1fr_0.9fr] gap-8 pl-3">
            <div className="flex flex-col justify-center gap-4">
              <div>
                <div className="mb-2 flex justify-between text-lg">
                  <span>Экономические потери, 2023</span>
                  <span className="font-mono text-[#c9c2b2]">280</span>
                </div>
                <div className="h-8 overflow-hidden rounded-full bg-[#1a221c]">
                  <div className="h-full w-full rounded-full bg-[#3d4a40]" />
                </div>
              </div>
              <div>
                <div className="mb-2 flex justify-between text-lg">
                  <span>Из них застраховано</span>
                  <span className="font-mono text-[#ff5a3c]">108</span>
                </div>
                <div className="h-8 overflow-hidden rounded-full bg-[#1a221c]">
                  <div className="h-full rounded-full bg-[#ff5a3c]" style={{ width: '39%' }} />
                </div>
              </div>
              <p className="text-lg text-[#8f988c]">Млрд долл. · Swiss Re Institute. Доля покрыта примерно на две пятых.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-[#1a221c] p-6 text-xl leading-snug text-[#c9c2b2]">
              <p className="font-brief text-3xl text-[#f3efe4]">Разрыв</p>
              <p className="mt-4">
                Есть полис — убыток уходит в пул премий и перестрахование. Нет полиса — просрочка,
                продажа имущества, дыра в региональном бюджете.
              </p>
              <p className="mt-4">В бедной стране зазор ещё шире, а бюджет как раз слабее.</p>
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'poor',
      ...speak('poor'),
      content: (
        <Frame>
          <div className="grid h-full grid-cols-2 gap-8 pl-3">
            <div className="flex flex-col justify-between">
              <div>
                <Kicker>08 · распределение</Kicker>
                <H>Один доллар ущерба бедному стоит дороже</H>
              </div>
              <p className="max-w-md text-xl leading-snug text-[#c9c2b2]">
                Нет запаса и страховки — восстановление медленнее, доля потерянного дохода выше.
                Национальный ВВП может просесть слабо, а бедный район потеряет годы накопления.
              </p>
            </div>
            <div className="flex flex-col justify-center rounded-3xl bg-[#ff5a3c] px-8 py-8 text-[#1a0e0b]">
              <p className="font-brief text-7xl leading-none">26 млн</p>
              <p className="mt-4 text-2xl leading-snug">
                человек в год стихийные бедствия сталкивают с бедностью
              </p>
              <p className="mt-6 font-mono text-sm">Hallegatte et al. Unbreakable. World Bank, 2017</p>
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'chains',
      ...speak('chains'),
      content: (
        <Frame>
          <div className="pl-3">
            <Kicker>09 · отрасли</Kicker>
            <H>Локальный удар, глобальный простой</H>
          </div>
          <div className="relative mt-4 ml-3 h-32 overflow-hidden rounded-2xl border border-white/10">
            <Shot src="/katastrofy/port.jpg" alt="Порт в тумане, краны стоят" className="h-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#121916]/75 via-transparent to-transparent" />
            <p className="absolute top-3 left-4 font-mono text-sm text-white">порт встал — сборка на другом берегу тоже</p>
          </div>
          <div className="mt-4 grid flex-1 grid-cols-4 gap-3 pl-3">
            {[
              ['Село', 'Урожай и скот пропадают сразу и часто без полиса'],
              ['Энергия', 'Сети, генерация и многолетний сдвиг баланса'],
              ['Порты', 'Встаёт экспорт, даже если завод внутри страны цел'],
              ['Сборка', 'Таиланд-2011: диски. Япония-2011: автокомпоненты'],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-white/10 bg-[#1a221c] p-4">
                <p className="font-brief text-3xl">{t}</p>
                <p className="mt-3 text-lg leading-snug text-[#c9c2b2]">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 pl-3 text-lg text-[#8f988c]">
            IPCC, WG II, Шестой оценочный доклад, 2022: экстремальные события уже входят в счёт инфраструктуры и продовольствия.
          </p>
        </Frame>
      ),
    },
    {
      id: 'policy',
      ...speak('policy'),
      content: (
        <Frame>
          <div className="pl-3">
            <Kicker>10 · до удара, не после</Kicker>
            <H>Где счёт реально уменьшают</H>
          </div>
          <ol className="mt-6 grid flex-1 grid-cols-5 gap-3 pl-3">
            {[
              ['Нормы', 'Сейсмостойкость и запрет опасных объектов в пойме'],
              ['Natech', 'Природная опасность — часть проекта АЭС и химплощадки'],
              ['Срок', 'Предупреждение и вовремя остановленный реактор'],
              ['Пул', 'Страхование и резерв бюджета до беды'],
              ['Второй поставщик', 'Запас и контракт на критическую деталь'],
            ].map(([t, d], i) => (
              <li key={t} className="flex flex-col rounded-2xl border border-white/10 bg-[#1a221c] p-4">
                <p className="font-mono text-sm text-[#ff5a3c]">{String(i + 1).padStart(2, '0')}</p>
                <p className="font-brief mt-3 text-2xl leading-tight">{t}</p>
                <p className="mt-3 text-lg leading-snug text-[#c9c2b2]">{d}</p>
              </li>
            ))}
          </ol>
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
          <ol className="mt-5 space-y-3 pl-3 text-2xl leading-snug">
            {[
              'Каналов несколько: капитал, выпуск, цепочки, бюджет, люди. Прямой ущерб — первый слой.',
              'Обычный год в мире — сотни миллиардов. Отдельные события имеют масштаб страны.',
              'Хвост Чернобыля и Фукусимы не виден в сводке одного года.',
              'Кто платит, решают страховка и бедность, а не только сила толчка.',
              'Дешевле снижать счёт до события: нормы, размещение, предупреждение, деньги заранее.',
            ].map((line, i) => (
              <li key={line} className="grid grid-cols-[3rem_1fr] gap-3 border-t border-white/10 pt-3">
                <span className="font-mono text-[#ff5a3c]">{String(i + 1).padStart(2, '0')}</span>
                <span>{line}</span>
              </li>
            ))}
          </ol>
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
          <ul className="mt-4 grid flex-1 grid-cols-2 gap-x-8 gap-y-2 pl-3 text-lg leading-snug text-[#c9c2b2]">
            {[
              'Krausmann E., Cruz A. M., Salzano E. Natech Risk Assessment and Management. Elsevier, 2017.',
              'Ranghieri F., Ishiwatari M. (eds.). Learning from Megadisasters. World Bank, 2014.',
              'Hallegatte S. et al. Unbreakable. World Bank, 2017.',
              'The Chernobyl Forum. Chernobyl’s Legacy. IAEA, 2005.',
              'World Bank. GRADE Report: 6 February 2023 Kahramanmaraş Earthquakes, Türkiye. 2023.',
              'Swiss Re Institute. sigma: Natural catastrophes. Ежегодные обзоры.',
              'NOAA NCEI. Billion-Dollar Weather and Climate Disasters.',
              'CRED / UCLouvain. EM-DAT: The International Disaster Database.',
              'IPCC. Climate Change 2022: Impacts, Adaptation and Vulnerability. WG II.',
              'UNDRR. Global Assessment Report on Disaster Risk Reduction.',
            ].map((line) => (
              <li key={line} className="border-t border-white/10 pt-2">
                {line}
              </li>
            ))}
          </ul>
        </Frame>
      ),
    },
  ],
}
