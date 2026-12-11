import { CorrectionCounter, DotGrid, DotLegend } from '../figures/DotGrid'
import { C, F, Frame, H1, Mono, P, T } from '../kit'
import type { Slide } from '../../../types'

const QUESTIONS = [
  { n: '1', text: 'Когда в науке можно верить модели, а когда нужен ещё и опыт?', from: 8, to: 43, who: 'Наука' },
  { n: '2', text: 'Что нейросеть уже делает с вашей учёбой и где граница честности?', from: 43, to: 64, who: 'Учёба' },
  { n: '3', text: 'С чего начать в Горном в этом семестре?', from: 64, to: 75, who: 'Горный' },
]

export const startSlides: Slide[] = [
  {
    id: 'hook',
    content: (
      <Frame
        tone="dark"
        contour="a"
        source="Szymanski et al., Nature 624 (2023); Author Correction, Nature 650 (2026)"
      >
        <div style={{ display: 'grid', gridTemplateColumns: '470px 1fr', columnGap: 48, height: '100%' }}>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <H1 dark size={56} width={470} style={{ lineHeight: 1.06 }}>
              Роботу-химику поверили. Потом пересчитали.
            </H1>
            <P dark size={T.small} width={450} style={{ marginTop: 22 }}>
              Ноябрь 2023, Nature: за 17 дней автономная лаборатория A-Lab получила 41 новое вещество из 58
              целевых. Январь 2026: авторы заново разобрали рентгенограммы.
            </P>
            <P dark size={T.small} width={450} style={{ marginTop: 14, color: C.onDark }}>
              Сегодня выясняем, чему верить, когда результат выдала нейросеть.
            </P>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 18 }}>
            <CorrectionCounter dark />
            <DotGrid dark />
            <DotLegend dark />
          </div>
        </div>
      </Frame>
    ),
  },
  {
    id: 'questions',
    content: (
      <Frame>
        <H1>Три вопроса на 70 минут</H1>
        <div style={{ marginTop: 34, display: 'flex', flexDirection: 'column' }}>
          {QUESTIONS.map((q, i) => (
            <div
              key={q.n}
              style={{
                display: 'grid',
                gridTemplateColumns: '84px 1fr 250px',
                alignItems: 'center',
                columnGap: 24,
                minHeight: 140,
                borderTop: `2px solid ${i === 0 ? C.ink : C.chalk3}`,
              }}
            >
              <span style={{ fontFamily: F.display, fontWeight: 300, fontSize: 96, lineHeight: 1, color: C.azurite }}>
                {q.n}
              </span>
              <span style={{ fontFamily: F.display, fontWeight: 500, fontSize: 36, lineHeight: 1.18, maxWidth: 640 }}>
                {q.text}
              </span>
              <div>
                <div style={{ position: 'relative', height: 14, background: C.chalk3 }}>
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      bottom: 0,
                      left: `${(q.from / 75) * 100}%`,
                      width: `${((q.to - q.from) / 75) * 100}%`,
                      background: C.azurite,
                    }}
                  />
                </div>
                <Mono size={T.micro} style={{ display: 'block', marginTop: 8 }}>
                  {q.who}, минуты {q.from}–{q.to}
                </Mono>
              </div>
            </div>
          ))}
        </div>
      </Frame>
    ),
  },
]
