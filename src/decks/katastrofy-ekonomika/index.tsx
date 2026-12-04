import type { ReactNode } from 'react'
import type { DeckDefinition } from '../../types'
import { disasterTalk } from './talk'

const theme = 'loss-ledger' as const

function speak(id: keyof typeof disasterTalk) {
  const entry = disasterTalk[id]
  return { noteTitle: entry.title, notes: entry.notes }
}

function GornyMark({ corner = 'right' }: { corner?: 'left' | 'right' }) {
  return (
    <img
      src="/katastrofy/gorny-logo.png"
      alt="Герб Горного университета"
      className={`pointer-events-none absolute top-4 z-20 h-16 w-auto object-contain sm:top-5 sm:h-[4.25rem] ${
        corner === 'right' ? 'right-5 sm:right-6' : 'left-5 sm:left-6'
      }`}
    />
  )
}

function Frame({ children, flush = false }: { children: ReactNode; flush?: boolean }) {
  return (
    <div
      className={`relative flex h-full flex-col overflow-hidden bg-[#121916] text-[#f3efe4] ${flush ? '' : 'px-10 py-8 pr-24 sm:px-12 sm:py-9 sm:pr-28'}`}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1.5 bg-[#ff5a3c]" />
      <GornyMark />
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

function Stat({
  value,
  label,
  source,
  height,
}: {
  value: string
  label: string
  source: string
  height: string
}) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#1a221c] px-5 pt-5 pb-4">
      <p className="font-brief text-6xl leading-none text-[#ff5a3c]">{value}</p>
      <p className="mt-3 text-xl leading-snug text-[#f3efe4]">{label}</p>
      <div className="mt-4 flex min-h-0 flex-1 items-end">
        <div className="w-full rounded-t-2xl bg-[#ff5a3c]" style={{ height }} />
      </div>
      <p className="mt-3 font-mono text-sm text-[#8f988c]">{source}</p>
    </div>
  )
}

export const disasterDeck: DeckDefinition = {
  slug: 'ekonomika-katastrof',
  title: 'Экономика природно-техногенных катастроф',
  date: '2026-11-24',
  aspect: '16:9',
  theme,
  subjectId: 'economics',
  description: 'Экономика · Тимкина М. И. · НТ-26-4',
  slides: [
    {
      id: 'title',
      ...speak('title'),
      content: (
        <Frame flush>
          <div className="grid h-full grid-cols-[1.12fr_0.88fr]">
            <div className="flex flex-col justify-between px-12 py-9">
              <div>
                <Kicker>Санкт-Петербургский горный университет</Kicker>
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
          <div className="mt-5 grid min-h-0 flex-1 grid-cols-3 gap-4 pl-3">
            {[
              ['Natech', 'Стихия запускает аварию', 'Цунами гасит охлаждение. Паводок топит резервуар. Ураган рвёт химическую площадку.', 'Фукусима: волна → станция'],
              ['Система', 'Удар по хозяйству', 'Город, сеть, порт и энергетика превращают природный удар в остановку выпуска.', 'Порт встал — экспорт тоже'],
              ['Хвост', 'Счёт длиннее дня', 'Отчуждение, переселение и потеря дохода длятся годы после заголовка.', 'Чернобыль: десятилетия'],
            ].map(([k, t, d, foot]) => (
              <div key={k} className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#1a221c] p-5">
                <div>
                  <p className="font-mono text-sm text-[#ff5a3c]">{k}</p>
                  <p className="font-brief mt-3 text-4xl leading-tight">{t}</p>
                  <p className="mt-4 text-2xl leading-snug text-[#c9c2b2]">{d}</p>
                </div>
                <p className="mt-4 border-t border-white/10 pt-3 font-mono text-base text-[#f3efe4]">{foot}</p>
              </div>
            ))}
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
          <ol className="mt-5 grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-3 pl-3">
            {[
              ['01', 'Капитал', 'Жильё, заводы, порты, энергоблоки. Это запас, который исчез в день удара.', 'стены и блоки'],
              ['02', 'Выпуск', 'Завод уцелел, но стоит без света, людей и подвоза. Теряется поток, не только запас.', 'простой смены'],
              ['03', 'Цепочки', 'Один узел гасит сборку на другом континенте. Локальный порт становится мировой ценой.', 'деталь не приехала'],
              ['04', 'Бюджет', 'Спасение, временное жильё и восстановление. Часто это новый долг, а не резерв.', 'дыра в казне'],
              ['05', 'Страхование', 'Есть полис — удар уходит в пул. Нет полиса — он остаётся на семье и фирме.', 'кто платит'],
              ['06', 'Люди', 'Травмы, миграция, пропуск учёбы. В учёте имущества этого канала часто нет.', 'долгий хвост'],
            ].map(([n, t, d, foot]) => (
              <li key={n} className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#1a221c] px-5 py-4">
                <div>
                  <p className="font-mono text-sm text-[#ff5a3c]">{n}</p>
                  <p className="font-brief mt-2 text-3xl text-[#f3efe4]">{t}</p>
                  <p className="mt-2 text-xl leading-snug text-[#c9c2b2]">{d}</p>
                </div>
                <p className="mt-3 font-mono text-sm text-[#8f988c]">{foot}</p>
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
              height="100%"
            />
            <Stat
              value="108"
              label="млрд долл. из них было застраховано. Остальное заплатили люди, фирмы и бюджеты"
              source="Swiss Re, sigma 1/2024"
              height="39%"
            />
            <Stat
              value="~200"
              label="млрд долл. в текущих ценах — одна Катрина в базе бедствий США"
              source="NOAA NCEI"
              height="71%"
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
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-2 gap-4 pl-3">
            <div className="relative h-full overflow-hidden rounded-3xl border border-white/10">
              <Shot src="/katastrofy/flood.jpg" alt="Затопленная ночная улица" className="absolute inset-0 h-full" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0c100e] via-[#0c100e]/90 to-transparent px-6 pt-28 pb-5">
                <p className="font-mono text-sm text-[#ff5a3c]">США · 2005</p>
                <p className="font-brief mt-1 text-5xl">Катрина</p>
                <p className="mt-2 max-w-md text-xl leading-snug text-[#f3efe4]">
                  Ураган, прорыв защиты города и остановка добычи в заливе. Один из самых дорогих
                  эпизодов в базе NOAA.
                </p>
              </div>
            </div>
            <div className="relative h-full overflow-hidden rounded-3xl border border-white/10">
              <Shot src="/katastrofy/quake.jpg" alt="Улица после землетрясения" className="absolute inset-0 h-full" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0c100e] via-[#0c100e]/90 to-transparent px-6 pt-28 pb-5">
                <p className="font-mono text-sm text-[#ff5a3c]">Турция · 6 февраля 2023</p>
                <p className="font-brief mt-1 text-5xl">34 млрд</p>
                <p className="mt-2 max-w-md text-xl leading-snug text-[#f3efe4]">
                  Прямой ущерб по GRADE. Восстановление — нормы, жильё, школы, сети — стоит заметно
                  больше этой суммы.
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
          <div className="mt-5 grid min-h-0 flex-1 grid-cols-[1.15fr_0.85fr] gap-5 pl-3">
            <div className="flex h-full flex-col justify-between gap-3">
              {[
                ['Экономические потери', '280', '100%', 'весь удар, 2023'],
                ['Застраховано', '108', '39%', 'ушло в полисы'],
                ['Осталось на людях и бюджетах', '172', '61%', 'страховой разрыв'],
              ].map(([name, num, width, note]) => (
                <div key={name} className="flex min-h-0 flex-1 flex-col justify-center">
                  <div className="mb-2 flex items-baseline justify-between gap-4">
                    <span className="text-2xl">{name}</span>
                    <span className="font-brief text-4xl text-[#ff5a3c]">{num}</span>
                  </div>
                  <div className="h-10 overflow-hidden rounded-full bg-[#1a221c]">
                    <div className="h-full rounded-full bg-[#ff5a3c]" style={{ width }} />
                  </div>
                  <p className="mt-1 font-mono text-sm text-[#8f988c]">{note} · млрд долл.</p>
                </div>
              ))}
            </div>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#1a221c] p-6 text-xl leading-snug">
              <div>
                <p className="font-brief text-4xl">Есть полис</p>
                <p className="mt-2 text-[#c9c2b2]">Убыток уходит в пул премий и перестрахование. Удар сглажен.</p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <p className="font-brief text-4xl">Нет полиса</p>
                <p className="mt-2 text-[#c9c2b2]">Просрочка, продажа имущества, дыра в региональном бюджете.</p>
              </div>
              <p className="font-mono text-sm text-[#8f988c]">Swiss Re. В бедной стране зазор шире, бюджет слабее.</p>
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
              <div className="max-w-lg space-y-3 text-2xl leading-snug text-[#c9c2b2]">
                <p>Нет запаса и страховки — восстановление медленнее, доля потерянного дохода выше.</p>
                <p>ВВП страны может просесть на доли процента, а бедный район потеряет годы накопления.</p>
                <p>Поэтому ремонт моста без выплат семьям закрепляет неравенство.</p>
              </div>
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
          <div className="mt-4 grid min-h-0 flex-1 grid-cols-[1.25fr_0.75fr] gap-4 pl-3">
            <div className="relative h-full overflow-hidden rounded-3xl border border-white/10">
              <Shot src="/katastrofy/port.jpg" alt="Порт в тумане, краны стоят" className="absolute inset-0 h-full" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#121916] to-transparent px-5 pt-16 pb-4">
                <p className="font-brief text-3xl">Порт встал — сборка тоже</p>
                <p className="mt-1 text-lg text-[#f3efe4]">IPCC, 2022: экстремумы уже входят в счёт инфраструктуры и продовольствия.</p>
              </div>
            </div>
            <ol className="flex h-full flex-col gap-2">
              {[
                ['Село', 'Урожай и скот пропадают сразу и часто без полиса'],
                ['Энергия', 'Сети, генерация и многолетний сдвиг баланса'],
                ['Порты', 'Экспорт встаёт, даже если завод внутри страны цел'],
                ['Сборка', 'Таиланд-2011: диски. Япония-2011: автокомпоненты'],
              ].map(([t, d]) => (
                <li key={t} className="flex flex-1 flex-col justify-center rounded-2xl border border-white/10 bg-[#1a221c] px-4">
                  <p className="font-brief text-2xl">{t}</p>
                  <p className="mt-1 text-lg leading-snug text-[#c9c2b2]">{d}</p>
                </li>
              ))}
            </ol>
          </div>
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
          <ol className="mt-4 flex min-h-0 flex-1 flex-col gap-2 pl-3">
            {[
              ['Нормы', 'Сейсмостойкость зданий и запрет опасных объектов в пойме и цунами-зоне'],
              ['Natech', 'Природная опасность — часть проекта АЭС, НПЗ и химической площадки'],
              ['Срок', 'Раннее предупреждение и реактор, остановленный до прихода волны'],
              ['Пул', 'Страхование и резерв бюджета собраны до беды, а не заём после неё'],
              ['Второй поставщик', 'Запас и контракт на критическую деталь, чтобы простой не уехал за границу'],
            ].map(([t, d], i) => (
              <li
                key={t}
                className="grid flex-1 grid-cols-[3.2rem_16rem_1fr] items-center gap-4 rounded-2xl border border-white/10 bg-[#1a221c] px-5"
              >
                <span className="font-mono text-lg text-[#ff5a3c]">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-brief text-3xl leading-none">{t}</span>
                <span className="text-xl leading-snug text-[#c9c2b2]">{d}</span>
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
          <ol className="mt-4 flex min-h-0 flex-1 flex-col gap-2 pl-3">
            {[
              'Каналов несколько: капитал, выпуск, цепочки, бюджет, люди. Прямой ущерб — только первый слой.',
              'Обычный год в мире — сотни миллиардов. Отдельные события сами имеют масштаб страны.',
              'Хвост Чернобыля и Фукусимы не виден в сводке одного года. Год бедствия — не весь счёт.',
              'Кто платит, решают страховка и бедность, а не только сила толчка и цена разрушенных стен.',
              'Дешевле снижать счёт до события: нормы, размещение, предупреждение и деньги заранее.',
            ].map((line, i) => (
              <li
                key={line}
                className="grid flex-1 grid-cols-[3.2rem_1fr] items-center gap-4 rounded-2xl border border-white/10 bg-[#1a221c] px-5"
              >
                <span className="font-mono text-lg text-[#ff5a3c]">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-2xl leading-snug">{line}</span>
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
          <ul className="mt-4 grid min-h-0 flex-1 grid-cols-2 grid-rows-5 gap-x-8 pl-3 text-xl leading-snug text-[#c9c2b2]">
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
              <li key={line} className="flex items-center border-t border-white/10">
                {line}
              </li>
            ))}
          </ul>
        </Frame>
      ),
    },
  ],
}
