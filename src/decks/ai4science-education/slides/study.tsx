import { Delta } from '../figures/Delta'
import { C, F, Frame, H1, Mono, P, T } from '../kit'
import { Col, Line } from './science'
import { Break } from './shared'
import type { Slide } from '../../../types'

const MONO_BOX = {
  fontFamily: F.mono,
  fontSize: 28,
  lineHeight: 1.35,
  color: C.ink,
  background: C.chalk2,
  padding: '20px 22px',
  minHeight: 120,
  boxSizing: 'border-box',
} as const

export const studySlides: Slide[] = [
  {
    id: 'part2',
    content: (
      <Break
        part="Часть II"
        title="Теперь то же самое, но у вас в аудитории"
        text="Что нейросеть уже делает с учёбой и где проходит граница честности."
        contour="b"
      />
    ),
  },
  {
    id: 'hands',
    content: (
      <Frame>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', columnGap: 40, height: '100%' }}>
          <div>
            <H1 width={720}>Поднимите руку: что вы уже делали с нейросетью</H1>
            <div style={{ marginTop: 30, display: 'flex', flexDirection: 'column', gap: 0 }}>
              {[
                ['Просили объяснить тему', C.malachite, 0],
                ['Просили проверить своё решение', C.malachite, 40],
                ['Просили набросать черновик', C.ochre, 80],
                ['Просили написать за вас', C.ochre, 120],
                ['Сдали, не прочитав', C.cinnabar, 160],
              ].map(([t, c, dx]) => (
                <div key={t as string} style={{ marginLeft: (dx as number), display: 'flex', alignItems: 'center', height: 80 }}>
                  <span style={{ width: 30, height: 30, borderRadius: 15, background: c as string, marginRight: 22, flexShrink: 0 }} />
                  <span style={{ fontFamily: F.display, fontSize: 36, color: C.ink }}>{t as string}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ alignSelf: 'end', paddingBottom: 12 }}>
            <P size={T.label + 2} width={300}>
              Граница честности проходит где-то по этой лестнице. К концу части решим, где именно.
            </P>
          </div>
        </div>
      </Frame>
    ),
  },
  {
    id: 'backward',
    content: (
      <Frame source="Bastani et al., PNAS 122 (2025): около тысячи школьников, Турция">
        <H1 width={1000}>С подсказками решали больше, а на экзамене написали хуже</H1>
        <div style={{ marginTop: 16 }}>
          <Delta />
        </div>
        <P size={T.small} width={1000} style={{ marginTop: 22 }}>
          Репетитор не давал готовых ответов, и потери на экзамене не было.
        </P>
      </Frame>
    ),
  },
  {
    id: 'feedback',
    content: (
      <Frame>
        <H1 width={1000}>Один и тот же ИИ: решает за вас или учит</H1>
        <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 40 }}>
          <Col color={C.cinnabar} title="Решебник">
            <div style={MONO_BOX}>Реши задачу 5.</div>
            <Line>Вы получили ответ. Думать не пришлось.</Line>
          </Col>
          <Col color={C.malachite} title="Репетитор">
            <div style={MONO_BOX}>Я решаю задачу 5 так: … Где ошибка? Ответ не говори.</div>
            <Line>Вы получили подсказку. Думаете дальше сами.</Line>
          </Col>
        </div>
      </Frame>
    ),
  },
  {
    id: 'policy',
    content: (
      <Frame>
        <H1 width={1000}>Три зоны, о которых нужно договориться заранее</H1>
        <div style={{ marginTop: 30 }}>
          {[
            [C.malachite, 'Можно всегда', 'объяснить тему, проверить свою работу, придумать вопросы для себя'],
            [C.ochre, 'С пометкой', 'черновик, перевод, код: напишите, что и где использовали'],
            [C.cinnabar, 'Нельзя', 'сдавать чужое как своё, пользоваться на контроле без разрешения'],
          ].map(([c, t, d]) => (
            <div
              key={t}
              style={{ display: 'grid', gridTemplateColumns: '14px 330px 1fr', columnGap: 24, alignItems: 'center', minHeight: 138, borderTop: `1px solid ${C.chalk3}` }}
            >
              <span style={{ height: 92, background: c }} />
              <span style={{ fontFamily: F.display, fontWeight: 600, fontSize: 38 }}>{t}</span>
              <span style={{ fontFamily: F.display, fontSize: T.body, lineHeight: 1.28, color: C.ink }}>{d}</span>
            </div>
          ))}
        </div>
        <Mono size={T.micro + 2} style={{ display: 'block', marginTop: 20 }}>
          Предложение для разговора с преподавателем, а не правило Горного.
        </Mono>
      </Frame>
    ),
  },
  {
    id: 'grading',
    content: (
      <Frame tone="dark" contour="c">
        <H1 dark width={1000}>Три формата, где списать не у кого</H1>
        <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', columnGap: 32 }}>
          <Col dark color={C.azuriteSoft} title="Защита на пять минут" minTitle={88}>
            <Line dark>Объясняете свою работу и отвечаете на два вопроса.</Line>
          </Col>
          <Col dark color={C.azuriteSoft} title="Черновики с историей" minTitle={88}>
            <Line dark>Показываете, как работа менялась, а не только итог.</Line>
          </Col>
          <Col dark color={C.azuriteSoft} title="Задача на ваших данных" minTitle={88}>
            <Line dark>Результат опыта или расчёта, которого нет в интернете.</Line>
          </Col>
        </div>
        <P dark size={T.lead - 4} width={900} style={{ marginTop: 64 }}>
          Просите такие форматы сами. Они защищают и вас.
        </P>
      </Frame>
    ),
  },
  {
    id: 'risks',
    content: (
      <Frame source="Bloomberg, 2 мая 2023">
        <H1 width={1000}>Всё, что вставили в чат, уже не только ваше</H1>
        <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 56 }}>
          <div style={{ borderTop: `8px solid ${C.cinnabar}`, paddingTop: 16 }}>
            <Mono size={T.label}>Весна 2023</Mono>
            <div style={{ marginTop: 10, fontFamily: F.display, fontSize: 32, lineHeight: 1.3 }}>
              Инженеры Samsung вставили в ChatGPT код и записи совещаний. Компания запретила генеративный
              ИИ на рабочих устройствах.
            </div>
          </div>
          <div style={{ borderTop: `8px solid ${C.ink}`, paddingTop: 16 }}>
            <Mono size={T.label}>Не вставляйте</Mono>
            <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <Line>персональные данные</Line>
              <Line>неопубликованные результаты и диплом</Line>
              <Line>чужие закрытые материалы</Line>
            </div>
          </div>
        </div>
      </Frame>
    ),
  },
]
