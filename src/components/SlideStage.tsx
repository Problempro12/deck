import { useCallback, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react'
import { aspectRatioValue } from '../lib/aspect'
import { SlideCanvas, type CanvasSize } from './SlideCanvas'
import { SlideMetaContext } from './SlideMeta'
import { clampSlideIndex } from '../lib/slideIndex'
import { getTheme, type DeckThemeId } from '../lib/themes'
import type { AspectRatio, Slide } from '../types'

export type SlideStageProps = {
  slides: Slide[]
  aspect?: AspectRatio
  theme?: DeckThemeId
  /** Если задан, слайды верстаются на фиксированном холсте и масштабируются целиком */
  canvas?: CanvasSize
  title: string
  index: number
  onIndexChange: (index: number) => void
}

export function SlideStage({
  slides,
  aspect = '16:9',
  theme = 'dark-academic',
  canvas,
  title,
  index,
  onIndexChange,
}: SlideStageProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [overviewOpen, setOverviewOpen] = useState(false)
  const [laserArmed, setLaserArmed] = useState(false)
  const [laserHold, setLaserHold] = useState(false)
  const [laserPos, setLaserPos] = useState<{ x: number; y: number } | null>(null)

  const total = slides.length
  const safeIndex = clampSlideIndex(index, total)
  const current = slides[safeIndex]
  const themeTokens = getTheme(theme)
  const laserVisible = (laserArmed || laserHold) && laserPos
  const slideIds = slides.map((slide) => slide.id)

  const goNext = useCallback(() => {
    onIndexChange(clampSlideIndex(safeIndex + 1, total))
  }, [onIndexChange, safeIndex, total])

  const goPrev = useCallback(() => {
    onIndexChange(clampSlideIndex(safeIndex - 1, total))
  }, [onIndexChange, safeIndex, total])

  const toggleFullscreen = useCallback(async () => {
    const node = stageRef.current
    if (!node) return

    if (document.fullscreenElement) {
      await document.exitFullscreen()
      return
    }

    await node.requestFullscreen()
  }, [])

  const updateLaserFromEvent = useCallback((event: ReactMouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    setLaserPos({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    })
  }, [])

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }
    document.addEventListener('fullscreenchange', onFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return

      if (event.key === 'Escape') {
        if (overviewOpen) {
          event.preventDefault()
          setOverviewOpen(false)
        }
        return
      }

      if (event.key === 'o' || event.key === 'O' || event.key === 'щ' || event.key === 'Щ') {
        event.preventDefault()
        setOverviewOpen((value) => !value)
        return
      }

      if (event.key === 'l' || event.key === 'L' || event.key === 'д' || event.key === 'Д') {
        event.preventDefault()
        setLaserArmed((value) => !value)
        return
      }

      if (overviewOpen) return

      if (event.key === 'ArrowRight' || event.key === ' ') {
        event.preventDefault()
        goNext()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goPrev()
      } else if (event.key === 'f' || event.key === 'F' || event.key === 'а' || event.key === 'А') {
        event.preventDefault()
        void toggleFullscreen()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [goNext, goPrev, overviewOpen, toggleFullscreen])

  if (total === 0) {
    return (
      <div className={`flex min-h-screen items-center justify-center ${themeTokens.stageChrome}`}>
        В этой презентации пока нет слайдов
      </div>
    )
  }

  return (
    <div className={`relative flex min-h-screen flex-col ${themeTokens.stageChrome}`}>
      <header className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
        <p className="truncate font-medium text-paper/90">{title}</p>
        <p aria-live="polite" className="font-mono text-xs text-muted tabular-nums">
          {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </p>
      </header>

      <div className="flex flex-1 items-center justify-center px-3 pb-3 sm:px-6 sm:pb-6">
        <div
          ref={stageRef}
          className="relative w-full max-w-[1280px] overflow-hidden rounded-lg border border-hairline bg-black"
          style={{ aspectRatio: aspectRatioValue(aspect) }}
          data-testid="slide-stage"
          onMouseMove={(event) => {
            if (laserArmed || laserHold) updateLaserFromEvent(event)
          }}
          onMouseDown={(event) => {
            if (event.button !== 0) return
            setLaserHold(true)
            updateLaserFromEvent(event)
          }}
          onMouseUp={() => setLaserHold(false)}
          onMouseLeave={() => {
            setLaserHold(false)
            if (!laserArmed) setLaserPos(null)
          }}
        >
          <SlideMetaContext.Provider value={{ index: safeIndex, total, ids: slideIds }}>
            <div className="absolute inset-0" key={current?.id}>
              {canvas ? <SlideCanvas {...canvas}>{current?.content}</SlideCanvas> : current?.content}
            </div>
          </SlideMetaContext.Provider>

          {laserVisible ? (
            <div
              data-testid="laser-dot"
              className="pointer-events-none absolute z-20 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500 shadow-[0_0_16px_rgba(239,68,68,0.9)]"
              style={{ left: `${laserPos.x}%`, top: `${laserPos.y}%` }}
            />
          ) : null}
        </div>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={goPrev}
            disabled={safeIndex === 0}
            className="rounded-md border border-hairline bg-ink-raised/40 px-3 py-2 text-sm transition-colors hover:bg-ink-raised disabled:cursor-not-allowed disabled:opacity-40"
          >
            Назад
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={safeIndex >= total - 1}
            className="rounded-md border border-hairline bg-ink-raised/40 px-3 py-2 text-sm transition-colors hover:bg-ink-raised disabled:cursor-not-allowed disabled:opacity-40"
          >
            Далее
          </button>
          <button
            type="button"
            onClick={() => setOverviewOpen(true)}
            className="rounded-md border border-hairline bg-ink-raised/40 px-3 py-2 text-sm transition-colors hover:bg-ink-raised"
          >
            Обзор
            <span className="ml-1.5 font-mono text-xs text-muted">O</span>
          </button>
          <button
            type="button"
            aria-pressed={laserArmed}
            onClick={() => setLaserArmed((value) => !value)}
            className={`rounded-md border px-3 py-2 text-sm transition-colors ${
              laserArmed
                ? 'border-red-500/40 bg-red-500/10 text-red-400'
                : 'border-hairline bg-ink-raised/40 hover:bg-ink-raised'
            }`}
          >
            Лазер
            <span className="ml-1.5 font-mono text-xs opacity-70">L</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => void toggleFullscreen()}
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-ink transition-colors hover:bg-accent/90"
        >
          {isFullscreen ? 'Свернуть' : 'Полный экран'}
          <span className="ml-1.5 font-mono text-xs opacity-70">F</span>
        </button>
      </footer>

      {overviewOpen ? (
        <div
          className="deck-overview absolute inset-0 z-30 overflow-auto bg-black/85 p-6 backdrop-blur-sm"
          data-testid="overview-grid"
          role="dialog"
          aria-label="Обзор слайдов"
        >
          <div className="mb-4 flex items-center justify-between text-white">
            <p className="text-sm opacity-70">Выбери слайд · Esc закрыть</p>
            <button
              type="button"
              onClick={() => setOverviewOpen(false)}
              className="rounded-md border border-white/20 px-3 py-1.5 text-sm hover:bg-white/10"
            >
              Закрыть
            </button>
          </div>
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {slides.map((slide, slideIndex) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => {
                  onIndexChange(slideIndex)
                  setOverviewOpen(false)
                }}
                className={`overflow-hidden rounded-md border text-left transition ${
                  slideIndex === safeIndex
                    ? 'border-accent ring-2 ring-accent/40'
                    : 'border-white/15 hover:border-white/40'
                }`}
              >
                <div className="relative bg-black" style={{ aspectRatio: aspectRatioValue(aspect) }}>
                  {canvas ? (
                    <SlideMetaContext.Provider value={{ index: slideIndex, total, ids: slideIds }}>
                      <div className="pointer-events-none absolute inset-0">
                        <SlideCanvas {...canvas}>{slide.content}</SlideCanvas>
                      </div>
                    </SlideMetaContext.Provider>
                  ) : (
                    <div className="pointer-events-none absolute inset-0 origin-top-left scale-[0.33]">
                      <div className="h-[300%] w-[300%]">{slide.content}</div>
                    </div>
                  )}
                </div>
                <div className="bg-white/5 px-3 py-2 font-mono text-xs text-white/70">
                  {String(slideIndex + 1).padStart(2, '0')}
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}
