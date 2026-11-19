/** Inline SVG visuals for the jargon deck — readable on a projector. */

export function TitleArt() {
  return (
    <svg viewBox="0 0 420 320" className="h-full w-full" aria-hidden="true">
      <rect x="24" y="36" width="372" height="248" rx="18" fill="#11141c" stroke="#e2b13c" strokeWidth="3" />
      <rect x="44" y="56" width="332" height="168" rx="8" fill="#0b0d14" />
      <text x="64" y="100" fill="#e2b13c" fontFamily="IBM Plex Mono, monospace" fontSize="22">
        {'> deploy --lang=ru'}
      </text>
      <text x="64" y="140" fill="#a3a9b8" fontFamily="IBM Plex Mono, monospace" fontSize="20">
        баг → ошибка
      </text>
      <text x="64" y="176" fill="#a3a9b8" fontFamily="IBM Plex Mono, monospace" fontSize="20">
        фича → функция
      </text>
      <text x="64" y="212" fill="#eef0f5" fontFamily="IBM Plex Mono, monospace" fontSize="20">
        норма: ясность
      </text>
      <circle cx="340" cy="250" r="8" fill="#e2b13c" />
      <circle cx="368" cy="250" r="8" fill="#7a8296" />
    </svg>
  )
}

export function VennLike() {
  return (
    <svg viewBox="0 0 520 280" className="h-full w-full" aria-hidden="true">
      <circle cx="180" cy="140" r="100" fill="#e2b13c33" stroke="#e2b13c" strokeWidth="3" />
      <circle cx="300" cy="140" r="100" fill="#5b8def33" stroke="#5b8def" strokeWidth="3" />
      <circle cx="240" cy="200" r="78" fill="#7a829633" stroke="#a3a9b8" strokeWidth="2" />
      <text x="130" y="120" fill="#eef0f5" fontSize="22" fontFamily="IBM Plex Sans, sans-serif">
        Жаргон
      </text>
      <text x="300" y="120" fill="#eef0f5" fontSize="22" fontFamily="IBM Plex Sans, sans-serif">
        Сленг
      </text>
      <text x="210" y="220" fill="#eef0f5" fontSize="20" fontFamily="IBM Plex Sans, sans-serif">
        IT-речь
      </text>
    </svg>
  )
}

export function SourceFlow() {
  const boxes = [
    { x: 10, label: 'English\nIT' },
    { x: 150, label: 'Сеть &\nсообщества' },
    { x: 290, label: 'Русская\nречь' },
    { x: 430, label: 'Норма /\nстиль' },
  ]
  return (
    <svg viewBox="0 0 580 160" className="h-full w-full" aria-hidden="true">
      {boxes.map((b, i) => (
        <g key={b.label}>
          <rect x={b.x} y="36" width="120" height="88" rx="12" fill="#11141c" stroke="#e2b13c" strokeWidth="2" />
          {b.label.split('\n').map((line, li) => (
            <text
              key={line}
              x={b.x + 60}
              y={72 + li * 28}
              textAnchor="middle"
              fill="#eef0f5"
              fontSize="20"
              fontFamily="IBM Plex Sans, sans-serif"
            >
              {line}
            </text>
          ))}
          {i < boxes.length - 1 ? (
            <path
              d={`M ${b.x + 124} 80 H ${boxes[i + 1].x - 4}`}
              stroke="#e2b13c"
              strokeWidth="3"
              markerEnd="url(#arrow)"
            />
          ) : null}
        </g>
      ))}
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#e2b13c" />
        </marker>
      </defs>
    </svg>
  )
}

/** Illustrative bar chart: motives for using computer jargon in speech. */
export function MotivesChart() {
  const rows = [
    { label: 'Скорость', value: 92 },
    { label: 'Точность в IT', value: 84 },
    { label: '«Свой круг»', value: 71 },
    { label: 'Мода / привычка', value: 58 },
  ]
  return (
    <svg viewBox="0 0 560 280" className="h-full w-full" aria-hidden="true">
      <text x="0" y="24" fill="#a3a9b8" fontSize="16" fontFamily="IBM Plex Mono, monospace">
        Зачем используют жаргон (схема-иллюстрация)
      </text>
      {rows.map((row, i) => {
        const y = 56 + i * 52
        const w = (row.value / 100) * 360
        return (
          <g key={row.label}>
            <text x="0" y={y + 22} fill="#eef0f5" fontSize="20" fontFamily="IBM Plex Sans, sans-serif">
              {row.label}
            </text>
            <rect x="160" y={y} width="360" height="32" rx="6" fill="#1a1e28" />
            <rect x="160" y={y} width={w} height="32" rx="6" fill="#e2b13c" />
            <text
              x={530}
              y={y + 22}
              textAnchor="end"
              fill="#eef0f5"
              fontSize="18"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight="600"
            >
              {row.value}%
            </text>
          </g>
        )
      })}
    </svg>
  )
}

/** Understanding drops when jargon is unexplained — illustrative line. */
export function ClarityChart() {
  const points = [
    [40, 40],
    [140, 55],
    [240, 90],
    [340, 150],
    [440, 210],
  ] as const
  const poly = points.map(([x, y]) => `${x},${y}`).join(' ')
  return (
    <svg viewBox="0 0 500 260" className="h-full w-full" aria-hidden="true">
      <text x="0" y="24" fill="#a3a9b8" fontSize="16" fontFamily="IBM Plex Mono, monospace">
        Понимание аудитории без пояснений
      </text>
      <line x1="40" y1="40" x2="40" y2="230" stroke="#2a3140" strokeWidth="2" />
      <line x1="40" y1="230" x2="460" y2="230" stroke="#2a3140" strokeWidth="2" />
      <polyline fill="none" stroke="#e2b13c" strokeWidth="4" points={poly} />
      {points.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="7" fill="#eef0f5" stroke="#e2b13c" strokeWidth="3" />
      ))}
      <text x="40" y="252" fill="#7a8296" fontSize="16" fontFamily="IBM Plex Sans, sans-serif">
        мало жаргона
      </text>
      <text x="340" y="252" fill="#7a8296" fontSize="16" fontFamily="IBM Plex Sans, sans-serif">
        много без перевода
      </text>
    </svg>
  )
}

export function RegisterGauge() {
  return (
    <svg viewBox="0 0 480 220" className="h-full w-full" aria-hidden="true">
      <text x="0" y="28" fill="#a3a9b8" fontSize="16" fontFamily="IBM Plex Mono, monospace">
        Шкала уместности
      </text>
      <rect x="20" y="70" width="440" height="36" rx="18" fill="#1a1e28" />
      <rect x="20" y="70" width="150" height="36" rx="18" fill="#3d8f6a" />
      <rect x="160" y="70" width="150" height="36" fill="#e2b13c" />
      <rect x="310" y="70" width="150" height="36" rx="18" fill="#c45c4a" />
      <text x="50" y="94" fill="#eef0f5" fontSize="18" fontFamily="IBM Plex Sans, sans-serif">
        чат IT
      </text>
      <text x="190" y="94" fill="#14110a" fontSize="18" fontFamily="IBM Plex Sans, sans-serif">
        доклад
      </text>
      <text x="340" y="94" fill="#eef0f5" fontSize="18" fontFamily="IBM Plex Sans, sans-serif">
        документ
      </text>
      <text x="20" y="150" fill="#eef0f5" fontSize="22" fontFamily="IBM Plex Sans, sans-serif">
        зелёный — свободно · жёлтый — с пояснением · красный — заменить
      </text>
    </svg>
  )
}

export function TypesIcons() {
  const items = [
    { title: 'Заимствования', sample: 'баг, деплой' },
    { title: 'Кальки', sample: 'облако, мышь' },
    { title: 'Гибриды', sample: 'залогиниться' },
    { title: 'Аббревиатуры', sample: 'API, UI, ПК' },
  ]
  return (
    <div className="grid h-full grid-cols-2 gap-4">
      {items.map((item) => (
        <div
          key={item.title}
          className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#11141c] p-5"
        >
          <p className="font-display text-3xl text-[#eef0f5]">{item.title}</p>
          <p className="font-mono text-xl text-[#e2b13c]">{item.sample}</p>
        </div>
      ))}
    </div>
  )
}
