import { C, F, Frame, H1, Mono, P, T } from '../kit'
import { Col, Line } from './science'
import { Break } from './shared'
import type { Slide } from '../../../types'

const SOURCES = [
  'Szymanski N. et al. An autonomous laboratory for the accelerated synthesis of novel materials. Nature 624, 86–91 (2023); Author Correction, Nature 650 (2026)',
  'Merchant A. et al. Scaling deep learning for materials discovery. Nature 624, 80–85 (2023)',
  'Jumper J. et al. Highly accurate protein structure prediction with AlphaFold. Nature 596, 583–589 (2021)',
  'Varadi M. et al. AlphaFold Protein Structure Database. Nucleic Acids Research 50 (2022)',
  'Rapp J. T. et al. Self-driving laboratories to autonomously navigate the protein fitness landscape. Nature Chemical Engineering 1 (2024)',
  'Bastani H. et al. Generative AI without guardrails can harm learning. PNAS 122 (2025)',
  'Mata v. Avianca, Inc., No. 22-cv-1461 (S.D.N.Y. 2023); Bloomberg, 2 мая 2023 (Samsung)',
]

export const gornySlides: Slide[] = [
  {
    id: 'part3',
    content: (
      <Break
        part="Часть III"
        title="А что делаем мы в Горном"
        text="Три небольших пилота на один семестр, чтобы проверить, работает ли это у нас."
        contour="c"
      />
    ),
  },
  {
    id: 'pilots',
    content: (
      <Frame>
        <H1 width={1000}>Три пилота на один семестр</H1>
        <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', columnGap: 32 }}>
          <Col color={C.azurite} title="Проверка ответа" minTitle={88}>
            <Line>Берём вопрос из вашего курса. ИИ отвечает, вы ищете ошибки по учебнику.</Line>
            <Mono size={T.label}>на выходе: список найденных ошибок</Mono>
          </Col>
          <Col color={C.azurite} title="Репетитор" minTitle={88}>
            <Line>Группа решает задачи с подсказками, контрольная идёт без ИИ.</Line>
            <Mono size={T.label}>на выходе: сравнение баллов</Mono>
          </Col>
          <Col color={C.azurite} title="Разбор открытия" minTitle={88}>
            <Line>Раз в две недели берём свежее «ИИ открыл» и идём по пяти вопросам.</Line>
            <Mono size={T.label}>на выходе: открытый разбор</Mono>
          </Col>
        </div>
        <Mono size={T.label} style={{ display: 'block', marginTop: 48 }}>
          План, который предлагается проверить, а не результаты.
        </Mono>
      </Frame>
    ),
  },
  {
    id: 'weeks',
    content: (
      <Frame tone="dark" contour="a">
        <H1 dark width={1000}>Четыре недели, и итоги видны всем</H1>
        <div style={{ marginTop: 120, position: 'relative' }}>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 15, height: 4, background: C.graphite3 }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', columnGap: 28 }}>
            {[
              ['Неделя 1', 'Набираем группы и выбираем темы'],
              ['Неделя 2', 'Запуск, первые задания'],
              ['Неделя 3', 'Контроль без ИИ'],
              ['Неделя 4', 'Разбор и открытый отчёт'],
            ].map(([w, t], i) => (
              <div key={w} style={{ position: 'relative' }}>
                <span style={{ display: 'block', width: 34, height: 34, borderRadius: 17, background: i === 3 ? C.malachiteSoft : C.ochre }} />
                <Mono dark size={T.label + 4} style={{ display: 'block', marginTop: 22 }}>{w}</Mono>
                <div style={{ marginTop: 12, fontFamily: F.display, fontSize: 34, lineHeight: 1.25, color: C.onDark }}>{t}</div>
              </div>
            ))}
          </div>
        </div>
      </Frame>
    ),
  },
  {
    id: 'metrics',
    content: (
      <Frame>
        <H1 width={1000}>Как поймём, что сработало</H1>
        <div style={{ marginTop: 32 }}>
          {[
            ['Найденные ошибки ИИ', 'сколько ошибок студенты нашли в ответах', 'к четвёртой неделе их больше'],
            ['Контроль без ИИ', 'баллы группы с репетитором и без него', 'не ниже, чем у остальных'],
            ['Время на задачу', 'минуты до верного решения', 'падает, а баллы нет'],
          ].map(([m, how, good]) => (
            <div
              key={m}
              style={{ display: 'grid', gridTemplateColumns: '340px 1fr 1fr', columnGap: 24, alignItems: 'center', minHeight: 130, borderTop: `1px solid ${C.chalk3}` }}
            >
              <span style={{ fontFamily: F.display, fontWeight: 600, fontSize: 34 }}>{m}</span>
              <span style={{ fontFamily: F.display, fontSize: 28, lineHeight: 1.25, color: C.mute }}>{how}</span>
              <span style={{ fontFamily: F.display, fontSize: 28, lineHeight: 1.25, color: C.malachite, fontWeight: 600 }}>{good}</span>
            </div>
          ))}
        </div>
        <P size={T.lead - 4} width={1000} style={{ marginTop: 32 }}>
          Провалом считаем одно: баллы без ИИ упали.
        </P>
      </Frame>
    ),
  },
  {
    id: 'society',
    content: (
      <Frame tone="dark" contour="b" crest>
        <H1 dark width={900}>Куда прийти, если стало интересно</H1>
        <div style={{ marginTop: 44, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', columnGap: 32 }}>
          <Col dark color={C.ochre} title="На разбор статьи" minTitle={88}>
            <Line dark>Читаем свежую работу и проходим по пяти вопросам.</Line>
          </Col>
          <Col dark color={C.ochre} title="Взять пилот" minTitle={88}>
            <Line dark>Один из трёх пилотов можно вести вместе со своей группой.</Line>
          </Col>
          <Col dark color={C.ochre} title="Принести задачу" minTitle={88}>
            <Line dark>Ваш вопрос «ИИ сказал, а так ли это» станет разбором.</Line>
          </Col>
        </div>
        <P dark size={T.small} width={900} style={{ marginTop: 40 }}>
          Студенческое общество исследования искусственного интеллекта. Детали после лекции.
        </P>
      </Frame>
    ),
  },
  {
    id: 'back',
    content: (
      <Frame tone="dark" contour="a">
        <div style={{ display: 'grid', gridTemplateColumns: '460px 1fr', columnGap: 56, height: '100%', alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: F.display, fontWeight: 300, fontSize: 150, lineHeight: 1, color: C.onDark }}>
              36<span style={{ color: C.onDarkMute }}>/57</span>
            </div>
            <Mono dark size={T.label}>вот сколько осталось от 41 из 58</Mono>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
            {[
              [C.ochre, 'Модель предложила', 'это гипотеза'],
              [C.malachiteSoft, 'Опыт проверил', 'это знание'],
              [C.azuriteSoft, 'Человек ответил', 'это ответственность'],
            ].map(([c, a, b]) => (
              <div key={a} style={{ borderLeft: `10px solid ${c}`, paddingLeft: 24 }}>
                <div style={{ fontFamily: F.display, fontWeight: 600, fontSize: 44, color: C.onDark }}>{a}</div>
                <div style={{ fontFamily: F.serif, fontStyle: 'italic', fontSize: T.small, color: C.onDarkMute }}>{b}</div>
              </div>
            ))}
          </div>
        </div>
      </Frame>
    ),
  },
  {
    id: 'sources',
    content: (
      <Frame>
        <H1>Источники</H1>
        <ol style={{ margin: '26px 0 0', paddingLeft: 28, display: 'flex', flexDirection: 'column', gap: 15 }}>
          {SOURCES.map((s) => (
            <li key={s} style={{ fontFamily: F.mono, fontSize: 21, lineHeight: 1.3, color: C.ink }}>
              {s}
            </li>
          ))}
        </ol>
      </Frame>
    ),
  },
  {
    id: 'thanks',
    content: (
      <Frame tone="dark" contour="b" crest>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '100%', paddingBottom: 28 }}>
          <H1 dark size={T.hero + 28}>Спасибо</H1>
          <P dark size={T.lead - 2} width={820} style={{ marginTop: 28 }}>
            Вопросы. А потом принесите свой «ИИ сказал», разберём по пяти вопросам.
          </P>
          <Mono dark size={T.label} style={{ marginTop: 36 }}>Савельев Д. С.</Mono>
        </div>
      </Frame>
    ),
  },
]
