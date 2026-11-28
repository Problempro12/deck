/** Signature 16:9 stage frame — brand scene, not a specific deck. */
export function StageMark({
  title = 'Deck',
  subtitle = '16:9 · сцена',
}: {
  title?: string
  subtitle?: string
}) {
  return (
    <div
      className="stage-mark relative w-full overflow-hidden rounded-xl border border-hairline bg-ink-deep"
      style={{ aspectRatio: '16 / 9' }}
      aria-hidden="true"
    >
      <div className="stage-mark-glow pointer-events-none absolute inset-x-[10%] -top-[20%] h-[70%] opacity-90" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgb(226_177_60/0.08),transparent_55%)]" />
      <div className="absolute inset-4 rounded-lg border border-hairline/80 sm:inset-5" />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <p className="font-display text-4xl font-medium tracking-tight text-paper sm:text-5xl lg:text-6xl">
          {title}
        </p>
        <p className="mt-3 font-mono text-xs tracking-wide text-muted sm:text-sm">{subtitle}</p>
      </div>
      <div className="absolute right-4 bottom-3 font-mono text-[10px] tracking-wide text-muted sm:right-5 sm:bottom-4">
        16:9
      </div>
    </div>
  )
}
