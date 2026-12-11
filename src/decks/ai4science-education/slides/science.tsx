import type { ReactNode } from 'react'
import { AlabLoop } from '../figures/AlabLoop'
import { Landscape } from '../figures/Landscape'
import { LogBars } from '../figures/LogBars'
import { C, F, Frame, H1, Mono, P, T, Term } from '../kit'
import type { Slide } from '../../../types'

/** Колонка с цветной линией сверху: основной «несущий» элемент слайдов-сравнений. */
export function Col({
  color,
  title,
  children,
  dark,
  minTitle,
}: {
  color: string
  title: string
  children: ReactNode
  dark?: boolean
  minTitle?: number
}) {
  return (
    <div style={{ borderTop: `8px solid ${color}`, paddingTop: 16 }}>
      <div style={{ fontFamily: F.display, fontWeight: 600, fontSize: 40, lineHeight: 1.1, minHeight: minTitle, color: dark ? C.onDark : C.ink }}>
        {title}
      </div>
      <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 20 }}>{children}</div>
    </div>
  )
}

export function Line({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <div
      style={{
        fontFamily: F.display,
        fontSize: T.body,
        lineHeight: 1.25,
        color: dark ? C.onDark : C.ink,
      }}
    >
      {children}
    </div>
  )
}

export function Step({ n, children, color }: { n: string; children: ReactNode; color: string }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '28px 1fr', columnGap: 12, alignItems: 'start' }}>
      <span style={{ width: 20, height: 20, marginTop: 10, background: color, borderRadius: 10 }} />
      <div style={{ fontFamily: F.display, fontSize: T.small, lineHeight: 1.28 }}>
        <span style={{ fontFamily: F.mono, fontSize: T.micro, color: C.mute, marginRight: 8 }}>{n}</span>
        {children}
      </div>
    </div>
  )
}

export const scienceSlides: Slide[] = [
  {
    id: 'mata',
    content: (
      <Frame source="Mata v. Avianca, Inc., No. 22-cv-1461 (S.D.N.Y., 22 июня 2023)">
        <H1 width={1000}>Юрист спросил ChatGPT, настоящее ли дело. Модель ответила: да</H1>
        <div
          style={{
            marginTop: 40,
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            columnGap: 28,
          }}
        >
          {[
            { big: '6', text: 'судебных дел выдумала модель', color: C.ochre },
            { big: '1', text: 'вопрос ей же: «это настоящее дело?»', color: C.ochre },
            { big: '0', text: 'дел нашёл судья в базах', color: C.cinnabar },
            { big: '5000 $', text: 'штраф юристам и фирме', color: C.cinnabar },
          ].map((x) => (
            <div key={x.text} style={{ borderTop: `8px solid ${x.color}`, paddingTop: 12 }}>
              <div style={{ fontFamily: F.display, fontWeight: 300, fontSize: 72, lineHeight: 1, whiteSpace: 'nowrap', color: C.ink }}>{x.big}</div>
              <div style={{ marginTop: 10, fontFamily: F.display, fontSize: T.small, lineHeight: 1.25, color: C.ink }}>
                {x.text}
              </div>
            </div>
          ))}
        </div>
        <Term word="ПРАВИЛО НОМЕР ОДИН" width={820} style={{ marginTop: 40 }}>
          Спросить у модели, права ли модель, не проверка. Нужен источник, который модель не писала.
        </Term>
      </Frame>
    ),
  },
  {
    id: 'words',
    content: (
      <Frame>
        <H1>Три слова, которые мы всю лекцию держим отдельно</H1>
        <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', columnGap: 36 }}>
          {[
            { w: 'Предсказание', c: C.ochre, t: 'Модель считает, что так вероятно. Это гипотеза, а не факт.' },
            { w: 'Подтверждение', c: C.malachite, t: 'Опыт, который модель не видела, показал то же самое.' },
            { w: 'Решение', c: C.azurite, t: 'Человек сказал: беру ответственность, это можно использовать.' },
          ].map((x) => (
            <div key={x.w} style={{ borderTop: `8px solid ${x.c}`, paddingTop: 18 }}>
              <div style={{ fontFamily: F.display, fontWeight: 600, fontSize: 46, color: C.ink }}>{x.w}</div>
              <div style={{ marginTop: 18, fontFamily: F.serif, fontStyle: 'italic', fontSize: 34, lineHeight: 1.32, color: C.ink }}>
                {x.t}
              </div>
            </div>
          ))}
        </div>
        <P style={{ marginTop: 64 }} width={900} size={T.lead - 2}>
          Цвета не случайны. Охра, малахит и лазурит будут означать ровно это до последнего слайда.
        </P>
      </Frame>
    ),
  },
  {
    id: 'alphafold',
    content: (
      <Frame source="Jumper et al., Nature 596 (2021); Varadi et al., NAR 50 (2022); Нобелевская премия по химии 2024">
        <H1 width={1000}>Там, где проверка дешёвая и общая, модели поверили целиком</H1>
        <div style={{ marginTop: 16 }}>
          <LogBars
            width={1088}
            labelWidth={410}
            rowHeight={88}
            minExp={5}
            maxExp={9}
            rows={[
              { label: 'Структур, найденных в опытах', value: 200000, text: '200 тыс.', color: C.azurite },
              { label: 'Предсказано AlphaFold', value: 214000000, text: '214 млн', color: C.ochre },
            ]}
          />
        </div>
        <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', columnGap: 28 }}>
          <Step n="CASP" color={C.malachite}>слепой конкурс: ответы спрятаны от моделей</Step>
          <Step n="PDB" color={C.malachite}>общая открытая база для сверки</Step>
          <Step n="pLDDT" color={C.malachite}>модель сама помечает, где не уверена</Step>
        </div>
      </Frame>
    ),
  },
  {
    id: 'gnome',
    content: (
      <Frame source="Merchant et al., Nature 624 (2023); DeepMind, 29 ноября 2023">
        <H1>2,2 млн кристаллов на бумаге, 736 уже получены в опыте</H1>
        <div style={{ marginTop: 24 }}>
          <LogBars
            width={1088}
            labelWidth={390}
            rowHeight={68}
            minExp={2}
            maxExp={7}
            rows={[
              { label: 'Было известно стабильных', value: 48000, text: '48 тыс.', color: C.azurite },
              { label: 'Предсказано GNoME', value: 2200000, text: '2,2 млн', color: C.ochre },
              { label: 'Самые стабильные из них', value: 381000, text: '381 тыс.', color: C.ochre },
              { label: 'Получены в лабораториях', value: 736, text: '736', color: C.malachite },
            ]}
          />
        </div>
        <P size={T.label + 2} width={1000}>
          Шкала логарифмическая: каждое деление в десять раз больше. Столбец «736» кажется
          крошечным, потому что он и есть крошечный.
        </P>
      </Frame>
    ),
  },
  {
    id: 'gap',
    content: (
      <Frame tone="dark" contour="c">
        <H1 dark width={1000}>
          Между «предсказано» и «доказано» три ступени
        </H1>
        <div style={{ marginTop: 44, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', columnGap: 28, alignItems: 'end' }}>
          {[
            { h: 150, c: C.ochre, ink: C.graphite, t: 'Предсказано', s: 'Модель: так вероятно' },
            { h: 250, c: C.graphite3, ink: C.onDark, t: 'Получено', s: 'Кто-то смешал, нагрел, получил' },
            { h: 350, c: C.malachite, ink: C.onDark, t: 'Подтверждено', s: 'Другой метод и другой человек согласились' },
          ].map((x) => (
            <div key={x.t}>
              <div style={{ height: x.h, background: x.c, padding: '16px 20px', color: x.ink }}>
                <div style={{ fontFamily: F.display, fontWeight: 600, fontSize: T.lead }}>{x.t}</div>
              </div>
              <div style={{ marginTop: 12, fontFamily: F.display, fontSize: T.small, lineHeight: 1.25, color: C.onDark }}>{x.s}</div>
            </div>
          ))}
        </div>
        <P dark size={T.small} width={900} style={{ marginTop: 28 }}>
          Модель сама стоит только на первой ступени.
        </P>
      </Frame>
    ),
  },
  {
    id: 'loop',
    content: (
      <Frame source="Szymanski et al., Nature 624 (2023)">
        <div style={{ display: 'grid', gridTemplateColumns: '760px 1fr', columnGap: 40, alignItems: 'center', height: '100%' }}>
          <div>
            <AlabLoop />
          </div>
          <div>
            <H1 size={46} width={290}>
              Цикл A-Lab замкнут. Человек в нём пунктиром
            </H1>
            <P size={T.label + 2} width={290} style={{ marginTop: 22 }}>
              Рецепт, синтез, рентген и разбор идут без рук. Человека зовут в конце.
            </P>
          </div>
        </div>
      </Frame>
    ),
  },
  {
    id: 'correction',
    content: (
      <Frame tone="dark" contour="a" source="Author Correction, Nature 650 (2026), к статье Szymanski et al., Nature 624 (2023)">
        <H1 dark width={1000}>
          Авторы сами убрали пять веществ из сорока одного
        </H1>
        <div style={{ marginTop: 52, display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 48, alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: F.display, fontWeight: 300, fontSize: 160, lineHeight: 1, color: C.onDark }}>
              <span style={{ textDecoration: 'line-through', textDecorationThickness: 5, color: C.cinnabarSoft }}>41</span>
              <span style={{ color: C.malachiteSoft }}> 36</span>
            </div>
            <Mono dark size={T.label}>новых веществ</Mono>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <Line dark>
              <b style={{ color: C.ochre }}>минус 4</b>: рентген это не доказывает
            </Line>
            <Line dark>
              <b style={{ color: C.cinnabarSoft }}>минус 1</b>: вещество было в обучающих данных модели
            </Line>
            <Line dark>
              Целей стало 57, а не 58
            </Line>
          </div>
        </div>
        <P dark size={T.lead - 4} width={950} style={{ marginTop: 64 }}>
          Хорошая новость тоже здесь: наука исправила себя сама, и об этом можно прочитать.
        </P>
      </Frame>
    ),
  },
  {
    id: 'sample',
    content: (
      <Frame source="Rapp et al., Nature Chemical Engineering 1 (2024).">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 600px', columnGap: 44, alignItems: 'center', height: '100%' }}>
          <div>
            <H1 size={46} width={440}>
              Четыре агента искали по отдельности и пришли к одной вершине
            </H1>
            <P size={T.small} width={440} style={{ marginTop: 24 }}>
              Система SAMPLE подбирала более термостабильный фермент. Каждый агент нашёл вариант
              выносливее исходного минимум на 12 градусов.
            </P>
          </div>
          <Landscape />
        </div>
      </Frame>
    ),
  },
  {
    id: 'division',
    content: (
      <Frame>
        <H1 width={1000}>Модель предлагает, машина делает, отвечает человек</H1>
        <div style={{ marginTop: 60, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', columnGap: 32 }}>
          <Col color={C.ochre} title="Модель">
            <Line>читает статьи и базы</Line>
            <Line>предлагает вещества и рецепты</Line>
            <Line>разбирает рентген и иногда ошибается</Line>
          </Col>
          <Col color={C.graphite3} title="Машина">
            <Line>смешивает и нагревает</Line>
            <Line>снимает рентген без выходных</Line>
            <Line>повторяет 17 дней подряд</Line>
          </Col>
          <Col color={C.azurite} title="Человек">
            <Line>решает, что считать доказательством</Line>
            <Line>сомневается в хорошем результате</Line>
            <Line>подписывает статью своим именем</Line>
          </Col>
        </div>
      </Frame>
    ),
  },
  {
    id: 'checklist',
    content: (
      <Frame tone="dark" contour="b">
        <H1 dark>Пять вопросов к любому «ИИ открыл»</H1>
        <div style={{ marginTop: 30 }}>
          {[
            ['Кто проверил, кроме самой модели?', 'судья и юрист'],
            ['Не было ли ответа в обучающих данных?', 'A-Lab, минус 1'],
            ['Повторили ли независимо?', 'четыре агента SAMPLE'],
            ['Известно ли, как часто модель ошибается?', 'AlphaFold и pLDDT'],
            ['Есть ли опыт, а не только расчёт?', 'GNoME, 736'],
          ].map(([q, tag], i) => (
            <div
              key={q}
              style={{
                display: 'grid',
                gridTemplateColumns: '64px 1fr 300px',
                alignItems: 'center',
                minHeight: 78,
                borderTop: `1px solid ${C.graphite3}`,
              }}
            >
              <span style={{ fontFamily: F.mono, fontSize: T.label, color: C.ochre }}>{i + 1}</span>
              <span style={{ fontFamily: F.display, fontWeight: 500, fontSize: T.small + 2, color: C.onDark }}>{q}</span>
              <Mono dark size={T.micro + 2}>{tag}</Mono>
            </div>
          ))}
        </div>
      </Frame>
    ),
  },
]
