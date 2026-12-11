import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

export type CanvasSize = { width: number; height: number }

type Props = CanvasSize & { children: ReactNode }

/**
 * Фиксированный холст: слайд верстается в `width × height` пикселей
 * и целиком масштабируется под окно (в том числе в полноэкранном режиме).
 * Лишнее место заливается фоном сцены, пропорции не искажаются.
 */
export function SlideCanvas({ width, height, children }: Props) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [fit, setFit] = useState({ scale: 1, dx: 0, dy: 0 })

  useLayoutEffect(() => {
    const host = hostRef.current
    if (!host) return

    const update = () => {
      const w = host.clientWidth
      const h = host.clientHeight
      if (w <= 0 || h <= 0) return
      const scale = Math.min(w / width, h / height)
      setFit({ scale, dx: (w - width * scale) / 2, dy: (h - height * scale) / 2 })
    }

    update()
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(update)
    observer.observe(host)
    return () => observer.disconnect()
  }, [width, height])

  return (
    <div ref={hostRef} className="absolute inset-0 overflow-hidden" data-testid="slide-canvas-host">
      <div
        data-testid="slide-canvas"
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width,
          height,
          transformOrigin: 'top left',
          transform: `translate(${fit.dx}px, ${fit.dy}px) scale(${fit.scale})`,
        }}
      >
        {children}
      </div>
    </div>
  )
}
