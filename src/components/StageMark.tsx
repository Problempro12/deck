/** Signature 16:9 stage frame — the one bright moment on quiet chrome. */
export function StageMark({
  title = 'Deck',
  subtitle = 'Сцена готова',
}: {
  title?: string
  subtitle?: string
}) {
  return (
    <div
      className="relative w-full overflow-hidden rounded-lg border border-hairline bg-ink-deep"
      style={{ aspectRatio: '16 / 9' }}
      aria-hidden="true"
    >
      {/* soft stage light — single moment, not a page wash */}
      <div
        className="pointer-events-none absolute inset-x-[18%] top-0 h-[55%] opacity-90"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgb(226 177 60 / 0.28) 0%, transparent 70%)',
        }}
      />
      <div className="absolute inset-4 rounded-md border border-hairline sm:inset-5" />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <p className="font-display text-4xl font-medium tracking-tight text-paper sm:text-5xl">
          {title}
        </p>
        <p className="mt-3 font-mono text-xs text-muted">{subtitle}</p>
      </div>
      <div className="absolute right-4 bottom-3 font-mono text-[10px] tracking-wide text-muted sm:right-5 sm:bottom-4">
        16:9
      </div>
    </div>
  )
}
