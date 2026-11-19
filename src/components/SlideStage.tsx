import { useCallback, useEffect, useRef, useState } from 'react'
import { aspectRatioValue } from '../lib/aspect'
import type { AspectRatio, Slide } from '../types'

export type SlideStageProps = {
  slides: Slide[]
  aspect?: AspectRatio
  title: string
}

export function SlideStage({ slides, aspect = '16:9', title }: SlideStageProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const total = slides.length
  const current = slides[Math.min(index, Math.max(total - 1, 0))]

  const goNext = useCallback(() => {
    setIndex((value) => Math.min(value + 1, Math.max(total - 1, 0)))
  }, [total])

  const goPrev = useCallback(() => {
    setIndex((value) => Math.max(value - 1, 0))
  }, [])

  const toggleFullscreen = useCallback(async () => {
    const node = stageRef.current
    if (!node) return

    if (document.fullscreenElement) {
      await document.exitFullscreen()
      return
    }

    await node.requestFullscreen()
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
  }, [goNext, goPrev, toggleFullscreen])

  if (total === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stage text-paper">
        В этой презентации пока нет слайдов
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-stage text-paper">
      <header className="flex items-center justify-between gap-4 px-4 py-3 text-sm text-paper/70">
        <p className="truncate font-medium text-paper">{title}</p>
        <p aria-live="polite">
          {index + 1} / {total}
        </p>
      </header>

      <div className="flex flex-1 items-center justify-center px-3 pb-3 sm:px-6 sm:pb-6">
        <div
          ref={stageRef}
          className="relative w-full max-w-[1280px] overflow-hidden rounded-sm bg-black shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
          style={{ aspectRatio: aspectRatioValue(aspect) }}
          data-testid="slide-stage"
        >
          <div className="absolute inset-0">{current?.content}</div>
        </div>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={goPrev}
            disabled={index === 0}
            className="rounded-md border border-white/15 px-3 py-2 text-sm transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Назад
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={index >= total - 1}
            className="rounded-md border border-white/15 px-3 py-2 text-sm transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Далее
          </button>
        </div>

        <button
          type="button"
          onClick={() => void toggleFullscreen()}
          className="rounded-md bg-accent px-3 py-2 text-sm font-medium text-white transition hover:brightness-110"
        >
          {isFullscreen ? 'Выйти из полного экрана' : 'Полный экран'}
          <span className="ml-2 text-white/70">(F)</span>
        </button>
      </footer>
    </div>
  )
}
