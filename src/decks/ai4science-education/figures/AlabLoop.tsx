import { C, F, T } from '../kit/tokens'

const NODE_W = 228
const NODE_H = 168
const GAP = 36
const ROW = 232

type Who = 'model' | 'machine' | 'human'

const NODES: { x: number; y: number; n: string; title: string; text: string; who: Who }[] = [
  { x: 0, y: 0, n: '1', title: 'Рецепт', text: 'Модель предлагает, как получить вещество', who: 'model' },
  { x: NODE_W + GAP, y: 0, n: '2', title: 'Синтез', text: 'Робот смешивает и греет порошки', who: 'machine' },
  { x: 2 * (NODE_W + GAP), y: 0, n: '3', title: 'Рентген', text: 'Снимаем, какие кристаллы вышли', who: 'machine' },
  { x: 2 * (NODE_W + GAP), y: ROW, n: '4', title: 'Разбор', text: 'Две модели читают снимок', who: 'model' },
  { x: NODE_W + GAP, y: ROW, n: '5', title: 'Новая попытка', text: 'Мало вещества: модель правит рецепт', who: 'model' },
  { x: 0, y: ROW, n: '', title: 'Человек', text: 'Выбирает цели, подписывает вывод', who: 'human' },
]

const W = 3 * NODE_W + 2 * GAP
const H = ROW + NODE_H

export function AlabLoop() {
  const color = (who: Who) => (who === 'model' ? C.ochre : who === 'human' ? C.azurite : C.graphite3)
  const arrow = (d: string, dashed = false) => (
    <path d={d} fill="none" stroke={C.ink} strokeWidth={3} strokeDasharray={dashed ? '7 6' : undefined} markerEnd="url(#al-arrow)" />
  )
  const mid = NODE_H / 2
  const colX = (c: number) => c * (NODE_W + GAP)
  return (
    <div style={{ position: 'relative', width: W, height: H }}>
      <svg width={W} height={H} style={{ position: 'absolute', left: 0, top: 0 }} aria-hidden="true">
        <defs>
          <marker id="al-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={C.ink} />
          </marker>
        </defs>
        {arrow(`M${colX(0) + NODE_W} ${mid} H${colX(1) - 4}`)}
        {arrow(`M${colX(1) + NODE_W} ${mid} H${colX(2) - 4}`)}
        {arrow(`M${colX(2) + NODE_W / 2} ${NODE_H} V${ROW - 4}`)}
        {arrow(`M${colX(2)} ${ROW + mid} H${colX(1) + NODE_W + 4}`)}
        {arrow(`M${colX(1) + NODE_W / 2} ${ROW} V${NODE_H + 4}`)}
        {arrow(`M${colX(0) + NODE_W / 2} ${ROW} V${NODE_H + 4}`, true)}
      </svg>
      {NODES.map((node) => {
        const human = node.who === 'human'
        const onColor = node.who === 'model' ? C.ink : C.onDark
        return (
          <div
            key={node.title}
            style={{
              position: 'absolute',
              left: node.x,
              top: node.y,
              width: NODE_W,
              height: NODE_H,
              boxSizing: 'border-box',
              padding: '14px 18px',
              background: human ? 'transparent' : color(node.who),
              border: human ? `3px dashed ${C.azurite}` : 'none',
              color: human ? C.ink : onColor,
              fontFamily: F.display,
            }}
          >
            <div style={{ fontWeight: 600, fontSize: T.small, lineHeight: 1.1 }}>
              {node.n ? <span style={{ fontFamily: F.mono, fontWeight: 500, marginRight: 10, opacity: 0.7 }}>{node.n}</span> : null}
              {node.title}
            </div>
            <div style={{ marginTop: 8, fontSize: T.label, lineHeight: 1.28, opacity: human ? 0.85 : 0.92 }}>{node.text}</div>
          </div>
        )
      })}
    </div>
  )
}
