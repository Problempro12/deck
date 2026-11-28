import { useState, type PointerEvent } from 'react'

type DemoFrame = {
  num: string
  kicker: string
  title: string
  note: string
  bars: number[]
}

const DEMO_FRAMES: DemoFrame[] = [
  {
    num: '01',
    kicker: 'ПОЛНЫЙ ЭКРАН · 16:9',
    title: 'Слайды на проекторе',
    note: 'Листай с телефона — экран в аудитории переключается без задержки.',
    bars: [72, 46, 88],
  },
  {
    num: '02',
    kicker: 'ДОКЛАДЧИК · ТЕЛЕФОН',
    title: 'Текст рядом с рукой',
    note: 'У каждого слайда свой фрагмент речи. Крупный шрифт, тёмный фон, ничего лишнего.',
    bars: [54, 84, 62],
  },
  {
    num: '03',
    kicker: 'ОБЗОР · ЛАЗЕР · ОФЛАЙН',
    title: 'Готово без интернета',
    note: 'Клавиши ← →, F для полноэкрана, O для сетки слайдов, L для лазерной указки.',
    bars: [90, 64, 48],
  },
]

/** Interactive Apple Continuity showcase: 16:9 projector stage synced with speaker phone. */
export function StageMark() {
  const [spot, setSpot] = useState({ x: 50, y: 18, active: false })
  const [frameIdx, setFrameIdx] = useState(0)

  const frame = DEMO_FRAMES[frameIdx]
  const total = DEMO_FRAMES.length

  const prev = () => setFrameIdx((i) => (i - 1 + total) % total)
  const next = () => setFrameIdx((i) => (i + 1) % total)

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    setSpot({ x, y, active: true })
  }

  return (
    <div
      className="stage-mark liquid-glass relative w-full overflow-hidden rounded-[28px] p-5 sm:p-7 lg:p-8"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setSpot({ x: 50, y: 18, active: false })}
    >
      {/* ambient studio refraction behind glass */}
      <div className="stage-mark-glow pointer-events-none absolute -inset-6" />

      {/* specular highlight following pointer */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: spot.active ? 1 : 0.5,
          background: `radial-gradient(560px circle at ${spot.x}% ${spot.y}%, rgb(255 255 255 / 0.13), transparent 55%)`,
        }}
      />

      {/* top specular hairline */}
      <div
        className="pointer-events-none absolute inset-x-10 top-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgb(255 255 255 / 0.45), transparent)',
        }}
      />

      {/* Continuity layout: Mac / Projector stage + sync bridge + iPhone speaker notes */}
      <div className="relative z-10 grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_auto_13.5rem] lg:grid-cols-[minmax(0,1fr)_auto_15rem]">
        {/* Projector 16:9 screen */}
        <div
          className="relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-white/[0.1] bg-[#0e0f12]/80 p-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.12)] sm:p-6"
          style={{ aspectRatio: '16 / 9' }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/14" />
              <span className="h-2 w-2 rounded-full bg-white/10" />
            </div>
            <span className="font-mono text-[10px] tracking-widest text-white/40">
              ПРОЕКТОР · 16:9
            </span>
          </div>

          <div className="my-auto py-3">
            <p className="font-mono text-[10px] tracking-[0.14em] text-white/45 sm:text-[11px]">
              {frame.kicker}
            </p>
            <p className="mt-2 text-2xl leading-tight font-semibold tracking-[-0.03em] text-white sm:text-3xl lg:text-[2rem]">
              {frame.title}
            </p>

            {/* abstract slide composition bars */}
            <div className="mt-5 grid grid-cols-3 gap-2.5" aria-hidden="true">
              {frame.bars.map((width, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-2.5"
                >
                  <div
                    className="h-1.5 rounded-full bg-white/25 transition-all duration-500"
                    style={{ width: `${width}%` }}
                  />
                  <div className="mt-2 h-1 w-2/3 rounded-full bg-white/10" />
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5">
              {DEMO_FRAMES.map((item, idx) => (
                <button
                  key={item.num}
                  type="button"
                  aria-label={`Демо-кадр ${item.num}`}
                  onClick={() => setFrameIdx(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === frameIdx ? 'w-6 bg-white/85' : 'w-1.5 bg-white/25 hover:bg-white/45'
                  }`}
                />
              ))}
            </div>
            <span className="font-mono text-[11px] text-white/45 tabular-nums">
              {frame.num} / 0{total}
            </span>
          </div>
        </div>

        {/* Sync bridge between phone and projector */}
        <div
          className="hidden flex-col items-center justify-center gap-2 md:flex"
          aria-hidden="true"
        >
          <div className="relative flex h-6 w-14 items-center justify-center">
            <div className="h-px w-full bg-gradient-to-r from-white/10 via-white/30 to-white/10" />
            <span className="continuity-pulse absolute h-1.5 w-1.5 rounded-full bg-[#30d158] shadow-[0_0_10px_#30d158]" />
          </div>
          <span className="font-mono text-[9px] tracking-[0.16em] text-white/35">SYNC</span>
        </div>

        {/* iPhone speaker notes silhouette */}
        <div className="hidden flex-col justify-between rounded-[26px] border border-white/[0.14] bg-[#0d0e11]/90 p-3.5 shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_18px_40px_-20px_rgb(0_0_0/0.9)] md:flex">
          <div>
            {/* Dynamic Island */}
            <div className="mx-auto mb-3.5 h-3.5 w-16 rounded-full bg-black ring-1 ring-white/[0.08]" />

            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-white/45">
                ДОКЛАД · {frame.num}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[9px] text-[#30d158]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#30d158] shadow-[0_0_8px_#30d158]" />
                LIVE
              </span>
            </div>

            <p className="mt-3 min-h-[4.75rem] text-xs leading-relaxed text-white/75">
              {frame.note}
            </p>
          </div>

          <div className="mt-4 flex items-center gap-1.5 border-t border-white/[0.08] pt-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Предыдущий демо-кадр"
              className="liquid-btn flex-1 rounded-full py-1.5 text-center font-mono text-xs"
            >
              ←
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Следующий демо-кадр"
              className="apple-btn-primary flex-1 rounded-full py-1.5 text-center font-mono text-xs font-medium"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
