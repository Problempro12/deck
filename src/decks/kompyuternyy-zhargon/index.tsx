import type { ReactNode } from 'react'
import { SlideShell } from '../../components/SlideShell'
import type { DeckDefinition } from '../../types'
import { jargonTalk } from './talk'
import {
  ClarityChart,
  MotivesChart,
  RegisterGauge,
  SourceFlow,
  TitleArt,
  TypesIcons,
  VennLike,
} from './visuals'

function speak(id: string) {
  const entry = jargonTalk[id]
  return entry ? { noteTitle: entry.title, notes: entry.notes } : {}
}

const theme = 'dark-academic' as const

function Frame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex h-full flex-col bg-[#0b0d14] px-10 py-8 text-[#eef0f5] sm:px-14 sm:py-10 ${className}`}>
      {children}
    </div>
  )
}

function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item, i) => (
        <li key={i} className="flex gap-4 text-2xl leading-snug sm:text-3xl">
          <span className="font-mono shrink-0 text-[#e2b13c]">{String(i + 1).padStart(2, '0')}</span>
          <span className="text-[#c8ceda]">{item}</span>
        </li>
      ))}
    </ul>
  )
}

function PairRow({ term, gloss }: { term: string; gloss: string }) {
  return (
    <div className="grid grid-cols-[minmax(8rem,14rem)_1fr] items-baseline gap-4 border-b border-white/10 py-3">
      <p className="font-mono text-2xl text-[#e2b13c] sm:text-3xl">{term}</p>
      <p className="text-2xl text-[#c8ceda] sm:text-3xl">{gloss}</p>
    </div>
  )
}

export const jargonDeck: DeckDefinition = {
  slug: 'kompyuternyy-zhargon',
  title: 'Компьютерный жаргон',
  date: '2026-11-20',
  aspect: '16:9',
  theme,
  subjectId: 'russian',
  description: 'Русский язык как государственный · Кочергин А. С. · ММ-26-1',
  slides: [
    {
      id: 'title',
      ...speak('title'),
      content: (
        <Frame>
          <div className="grid h-full grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="font-mono text-lg text-[#e2b13c] sm:text-xl">
                Русский язык как государственный
              </p>
              <h1 className="font-display mt-4 text-6xl leading-[1.02] font-medium tracking-tight sm:text-7xl">
                Компьютерный
                <span className="block text-[#c8ceda]">жаргон</span>
              </h1>
              <p className="mt-8 max-w-xl text-2xl leading-snug text-[#a3a9b8] sm:text-3xl">
                Как профессиональная речь IT входит в русский язык и где проходит граница нормы
              </p>
              <div className="mt-10 space-y-2 border-t border-white/10 pt-6 text-2xl sm:text-3xl">
                <p className="font-medium">Кочергин Александр Сергеевич</p>
                <p className="font-mono text-xl text-[#e2b13c] sm:text-2xl">группа ММ-26-1</p>
              </div>
            </div>
            <div className="hidden h-[280px] lg:block xl:h-[320px]">
              <TitleArt />
            </div>
          </div>
        </Frame>
      ),
    },
    {
      id: 'plan',
      ...speak('plan'),
      content: (
        <SlideShell theme={theme} title="План выступления">
          <div className="grid h-full grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              ['01', 'Понятия', 'Жаргон, сленг, арго — чем отличаются'],
              ['02', 'Контекст', 'Почему это важно для государственного языка'],
              ['03', 'Откуда', 'Источники и типы компьютерных единиц'],
              ['04', 'Практика', 'Функции, риски, правила выбора регистра'],
            ].map(([n, t, d]) => (
              <div key={n} className="rounded-xl border border-white/10 bg-[#11141c] p-5">
                <p className="font-mono text-xl text-[#e2b13c]">{n}</p>
                <p className="font-display mt-2 text-3xl text-[#eef0f5] sm:text-4xl">{t}</p>
                <p className="mt-3 text-xl text-[#a3a9b8] sm:text-2xl">{d}</p>
              </div>
            ))}
          </div>
        </SlideShell>
      ),
    },
    {
      id: 'definition',
      ...speak('definition'),
      content: (
        <SlideShell theme={theme} title="Что такое жаргон">
          <div className="grid h-full gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <Bullets
              items={[
                'Социальный вариант языка узкой группы: профессия, хобби, сообщество',
                'Служит быстрому общению «своих» и называнию специальных понятий',
                'От литературной нормы отличается лексикой и иногда словообразованием',
                'Компьютерный жаргон — речь разработчиков, админов, геймеров, пользователей сети',
              ]}
            />
            <div className="rounded-xl border border-[#e2b13c]/40 bg-[#11141c] p-6">
              <p className="font-mono text-lg text-[#e2b13c]">Коротко</p>
              <p className="font-display mt-4 text-3xl leading-snug text-[#eef0f5] sm:text-4xl">
                Жаргон — не «плохой русский», а слой речи со своей задачей
              </p>
            </div>
          </div>
        </SlideShell>
      ),
    },
    {
      id: 'vs-slang',
      ...speak('vs-slang'),
      content: (
        <SlideShell theme={theme} title="Жаргон, сленг, арго">
          <div className="grid h-full gap-6 lg:grid-cols-2">
            <div className="space-y-2">
              <PairRow term="Жаргон" gloss="устойчивая профессиональная / групповая лексика" />
              <PairRow term="Сленг" gloss="более свободная, часто эмоциональная лексика" />
              <PairRow term="Арго" gloss="закрытый код, иногда с установкой на тайну" />
              <PairRow term="В IT" gloss="границы размыты: «баг» ближе к термину, «зафейлить» — к сленгу" />
            </div>
            <div className="min-h-[200px]">
              <VennLike />
            </div>
          </div>
        </SlideShell>
      ),
    },
    {
      id: 'why-state',
      ...speak('why-state'),
      content: (
        <SlideShell theme={theme} title="Связь с государственным языком">
          <Bullets
            items={[
              'Русский язык — язык законов, документов, образования и публичной речи',
              'Цифровая среда постоянно вводит англицизмы быстрее, чем закрепляется норма',
              'Задача не запретить жаргон, а уметь выбирать регистр: кто слушает и зачем',
              'Государственный и деловой стиль требуют ясности: непонятное слово = барьер',
              'Умение «переводить» жаргон на литературный русский — часть языковой культуры',
            ]}
          />
        </SlideShell>
      ),
    },
    {
      id: 'sources',
      ...speak('sources'),
      content: (
        <SlideShell theme={theme} title="Откуда берётся компьютерный жаргон">
          <div className="flex h-full flex-col gap-6">
            <div className="h-[140px] shrink-0 sm:h-[160px]">
              <SourceFlow />
            </div>
            <Bullets
              items={[
                'Английский — язык кода, документации, интерфейсов и международных команд',
                'Новое явление часто появляется раньше устойчивого русского термина',
                'Форумы, чаты, стримы и соцсети ускоряют распространение слов',
                'Старые русские слова получают новые значения: окно, меню, мышь, облако',
              ]}
            />
          </div>
        </SlideShell>
      ),
    },
    {
      id: 'types',
      ...speak('types'),
      content: (
        <SlideShell theme={theme} title="Типы единиц в речи">
          <div className="grid h-full gap-6 lg:grid-cols-2">
            <TypesIcons />
            <Bullets
              items={[
                'Прямые заимствования: баг, фича, коммит, деплой, фреймворк',
                'Кальки и переносы: cloud → облако; mouse → мышь',
                'Гибриды с русскими аффиксами: залогиниться, пофиксить, задеплоить',
                'Аббревиатуры: API, UI, UX, CPU и привычные ПК, ОС',
              ]}
            />
          </div>
        </SlideShell>
      ),
    },
    {
      id: 'examples',
      ...speak('examples'),
      content: (
        <SlideShell theme={theme} title="Словарь: жаргон → понятный русский">
          <div className="space-y-1">
            <PairRow term="баг" gloss="ошибка в программе или системе" />
            <PairRow term="фича" gloss="функция / новая возможность продукта" />
            <PairRow term="деплой" gloss="развёртывание и публикация версии" />
            <PairRow term="рефакторинг" gloss="перестройка кода без смены поведения" />
            <PairRow term="апрув" gloss="согласование, одобрение решения" />
            <PairRow term="хардкодить" gloss="жёстко прописывать значение в коде" />
            <PairRow term="залогиниться" gloss="войти в учётную запись" />
          </div>
        </SlideShell>
      ),
    },
    {
      id: 'functions',
      ...speak('functions'),
      content: (
        <SlideShell theme={theme} title="Зачем жаргон нужен специалистам">
          <div className="grid h-full gap-6 lg:grid-cols-2">
            <div className="min-h-[220px]">
              <MotivesChart />
            </div>
            <Bullets
              items={[
                'Одно точное слово вместо длинного описания',
                'Скорость в командном чате и на стендапе',
                'Ощущение профессионального круга',
                'Совместимость с англоязычной документацией и инструментами',
              ]}
            />
          </div>
        </SlideShell>
      ),
    },
    {
      id: 'risks',
      ...speak('risks'),
      content: (
        <SlideShell theme={theme} title="Риски для понимания и нормы">
          <div className="grid h-full gap-6 lg:grid-cols-2">
            <Bullets
              items={[
                'Слушатель вне IT может просто не понять ключевую мысль',
                'Модное слово иногда маскирует отсутствие точного смысла',
                'Жаргон в заявлении, отчёте или публичном докладе ломает стиль',
                'Страдает ясность государственного и делового общения',
              ]}
            />
            <div className="min-h-[200px] rounded-xl border border-white/10 bg-[#11141c] p-4">
              <ClarityChart />
            </div>
          </div>
        </SlideShell>
      ),
    },
    {
      id: 'norm',
      ...speak('norm'),
      content: (
        <SlideShell theme={theme} title="Когда уместно, а когда нет">
          <div className="flex h-full flex-col gap-6">
            <div className="h-[180px] shrink-0">
              <RegisterGauge />
            </div>
            <div className="grid flex-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#3d8f6a]/50 bg-[#11141c] p-5">
                <p className="font-display text-3xl text-[#eef0f5]">Можно</p>
                <ul className="mt-4 space-y-2 text-2xl text-[#c8ceda]">
                  <li>рабочий чат команды</li>
                  <li>техдокументация для IT</li>
                  <li>доклад среди специалистов</li>
                </ul>
              </div>
              <div className="rounded-xl border border-[#c45c4a]/50 bg-[#11141c] p-5">
                <p className="font-display text-3xl text-[#eef0f5]">Лучше заменить</p>
                <ul className="mt-4 space-y-2 text-2xl text-[#c8ceda]">
                  <li>официальные документы</li>
                  <li>выступление «для всех»</li>
                  <li>учебный текст без пояснения</li>
                </ul>
              </div>
            </div>
          </div>
        </SlideShell>
      ),
    },
    {
      id: 'practice',
      ...speak('practice'),
      content: (
        <SlideShell theme={theme} title="Практические правила">
          <div className="grid h-full gap-4 sm:grid-cols-2">
            {[
              ['Смысл первым', 'Сначала ясно сформулируй мысль, потом выбирай слово'],
              ['Перевод рядом', 'Если термин редкий — дай русский эквивалент в той же фразе'],
              ['Регистр важнее моды', 'В гос- и деловой речи побеждает нейтральная лексика'],
              ['Инструмент, не статус', 'Жаргон не делает речь «современнее», если он мешает пониманию'],
            ].map(([t, d]) => (
              <div key={t} className="rounded-xl border border-white/10 bg-[#11141c] p-5">
                <p className="font-display text-3xl text-[#e2b13c] sm:text-4xl">{t}</p>
                <p className="mt-3 text-2xl leading-snug text-[#c8ceda] sm:text-3xl">{d}</p>
              </div>
            ))}
          </div>
        </SlideShell>
      ),
    },
    {
      id: 'conclusion',
      ...speak('conclusion'),
      content: (
        <SlideShell theme={theme} title="Выводы">
          <Bullets
            items={[
              'Компьютерный жаргон — закономерный слой профессиональной русской речи',
              'Он экономит время в IT, но конкурирует с ясностью вне узкого круга',
              'Для государственного языка важен осознанный выбор регистра',
              'Грамотный носитель понимает жаргон и умеет говорить без него',
              'Критерий простой: тебя поняли те, кому адресовано сообщение',
            ]}
          />
        </SlideShell>
      ),
    },
    {
      id: 'thanks',
      ...speak('thanks'),
      content: (
        <Frame className="justify-between">
          <div>
            <p className="font-mono text-xl text-[#e2b13c]">ММ-26-1 · Русский язык как государственный</p>
            <h1 className="font-display mt-6 text-6xl leading-tight font-medium sm:text-7xl">
              Спасибо
              <span className="mt-2 block text-[#c8ceda]">за внимание</span>
            </h1>
            <p className="mt-8 max-w-3xl text-3xl text-[#a3a9b8]">
              Готов ответить на вопросы: где проходит граница между удобным термином и лишним
              англицизмом?
            </p>
          </div>
          <div className="border-t border-white/10 pt-6 text-2xl sm:text-3xl">
            <p className="font-medium">Кочергин Александр Сергеевич</p>
            <p className="mt-2 font-mono text-xl text-[#e2b13c]">Компьютерный жаргон</p>
          </div>
        </Frame>
      ),
    },
  ],
}
