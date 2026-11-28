import { useState, type PointerEvent } from 'react'

/** Signature 16:9 stage frame — Liquid Glass optics on graphite, brand-only. */
export function StageMark({
  title = 'Deck',
  subtitle = '16:9 · сцена готова',
}: {
  title?: string
  subtitle?: string
}) {
  const [spot, setSpot] = useState({ x: 50, y: 18, active: false })

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    setSpot({ x, y, active: true })
  }

  return (
    <div
      className="stage-mark liquid-glass group relative w-full overflow-hidden rounded-[28px]"
      style={{ aspectRatio: '16 / 9' }}
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setSpot({ x: 50, y: 18, active: false })}
    >
      {/* ambient studio refraction behind glass */}
      <div className="stage-mark-glow pointer-events-none absolute -inset-6" />

      {/* specular highlight following pointer */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: spot.active ? 1 : 0.55,
          background: `radial-gradient(520px circle at ${spot.x}% ${spot.y}%, rgb(255 255 255 / 0.14), transparent 55%)`,
        }}
      />

      {/* top specular hairline */}
      <div
        className="pointer-events-none absolute inset-x-8 top-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgb(255 255 255 / 0.45), transparent)',
        }}
      />

      {/* inner projection frame */}
      <div className="pointer-events-none absolute inset-4 rounded-[20px] border border-white/[0.08] bg-black/20 sm:inset-6" />

      {/* minimal macOS-like top status dots (monochrome graphite) */}
      <div className="pointer-events-none absolute top-7 left-7 flex items-center gap-1.5 sm:top-9 sm:left-9">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/14" />
        <span className="h-2 w-2 rounded-full bg-white/10" />
      </div>

      <div className="pointer-events-none absolute top-7 right-7 font-mono text-[11px] tracking-wide text-white/40 sm:top-9 sm:right-9">
        KEYNOTE · SYNC
      </div>

      {/* centered brand */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <p className="apple-headline text-5xl font-semibold tracking-[-0.04em] sm:text-6xl lg:text-7xl">
          {title}
        </p>
        <p className="mt-3 text-sm font-normal tracking-wide text-white/50 sm:text-base">
          {subtitle}
        </p>
      </div>

      {/* subtle bottom bar */}
      <div className="pointer-events-none absolute right-7 bottom-6 left-7 flex items-center justify-between font-mono text-[11px] tracking-wide text-white/35 sm:right-9 sm:bottom-8 sm:left-9">
        <span>deck.kpit.pw</span>
        <span>16:9</span>
      </div>
    </div>
  )
}
