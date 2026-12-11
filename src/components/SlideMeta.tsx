import { createContext, useContext } from 'react'

/** Где сейчас слайд в колоде. Нужен слайдам, которые рисуют навигатор по лекции. */
export type SlideMeta = {
  index: number
  total: number
  ids: string[]
}

export const SlideMetaContext = createContext<SlideMeta>({ index: 0, total: 1, ids: [] })

export function useSlideMeta(): SlideMeta {
  return useContext(SlideMetaContext)
}
