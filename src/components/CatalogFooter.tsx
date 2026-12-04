const YEAR = new Date().getFullYear()

export function CatalogFooter() {
  return (
    <footer className="catalog-footer relative mt-24 border-t border-white/[0.08] pt-14 pb-10 sm:mt-28 sm:pt-16 sm:pb-12">
      <div
        className="pointer-events-none absolute inset-x-0 -top-24 h-48 opacity-70"
        style={{
          background:
            'radial-gradient(ellipse 55% 80% at 50% 100%, rgb(255 255 255 / 0.07), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-4xl px-1">
        <div className="liquid-panel overflow-hidden rounded-[28px] px-6 py-8 sm:px-8 sm:py-10">
          <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12">
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-white/40 uppercase">Автор</p>
              <p className="apple-headline mt-3 text-3xl leading-none font-semibold tracking-[-0.03em] sm:text-4xl">
                Кочергин Александр
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/55 sm:text-base">
                Студент Санкт-Петербургского горного университета императрицы Екатерины II.
                Группа ММ-26-1. Deck — сцена для докладов на проекторе и телефоне.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-white/65">
                  ММ-26-1
                </span>
                <span className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-white/65">
                  Горный · ИБИО
                </span>
                <span className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-white/65">
                  deck.kpit.pw
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-8 border-t border-white/[0.08] pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div>
                <p className="font-mono text-[11px] tracking-[0.18em] text-white/40 uppercase">Студия</p>
                <a
                  href="https://auvro.ru"
                  target="_blank"
                  rel="noreferrer"
                  className="catalog-footer-link group mt-3 inline-flex items-baseline gap-2"
                >
                  <span className="text-3xl leading-none font-semibold tracking-[-0.035em] text-white sm:text-4xl">
                    auvro
                  </span>
                  <span className="text-lg text-white/35 transition-colors group-hover:text-white/70">.ru</span>
                </a>
                <p className="mt-3 text-sm leading-relaxed text-white/50">
                  Независимая digital-студия. Сайты, лендинги и продукты с фокусом на заявки и скорость.
                </p>
              </div>

              <div className="flex flex-col gap-2.5">
                <a
                  href="https://auvro.ru"
                  target="_blank"
                  rel="noreferrer"
                  className="catalog-footer-link inline-flex w-fit items-center gap-2 text-sm text-white/75"
                >
                  <span>auvro.ru</span>
                  <span aria-hidden="true" className="text-white/35">
                    ↗
                  </span>
                </a>
                <a
                  href="mailto:hello@auvro.ru"
                  className="catalog-footer-link inline-flex w-fit text-sm text-white/75"
                >
                  hello@auvro.ru
                </a>
                <a
                  href="https://t.me/AuvroRobot"
                  target="_blank"
                  rel="noreferrer"
                  className="catalog-footer-link inline-flex w-fit text-sm text-white/75"
                >
                  Telegram @AuvroRobot
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 px-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/35">
            © {YEAR} Кочергин А. С. · Сделано в{' '}
            <a
              href="https://auvro.ru"
              target="_blank"
              rel="noreferrer"
              className="catalog-footer-link text-white/55"
            >
              Auvro
            </a>
          </p>
          <p className="font-mono text-[11px] text-white/30">проектор · телефон · офлайн</p>
        </div>
      </div>
    </footer>
  )
}
