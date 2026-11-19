import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState, type ReactNode } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { SlideStage } from './SlideStage'

function Harness({
  slides = [
    { id: '1', content: <div>Слайд один</div> },
    { id: '2', content: <div>Слайд два</div> },
  ],
}: {
  slides?: { id: string; content: ReactNode }[]
}) {
  const [index, setIndex] = useState(0)
  return (
    <SlideStage title="Тест" slides={slides} index={index} onIndexChange={setIndex} />
  )
}

describe('SlideStage', () => {
  it('navigates to next and previous slides', async () => {
    const user = userEvent.setup()
    render(<Harness />)

    expect(screen.getByText('Слайд один')).toBeInTheDocument()
    expect(screen.getByText('01 / 02')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Далее' }))
    expect(screen.getByText('Слайд два')).toBeInTheDocument()
    expect(screen.getByText('02 / 02')).toBeInTheDocument()


    await user.click(screen.getByRole('button', { name: 'Назад' }))
    expect(screen.getByText('Слайд один')).toBeInTheDocument()
  })

  it('requests fullscreen on the stage root', async () => {
    const user = userEvent.setup()
    const requestFullscreen = vi.fn().mockResolvedValue(undefined)

    render(<Harness slides={[{ id: '1', content: <div>Слайд</div> }]} />)

    const stage = screen.getByTestId('slide-stage')
    Object.defineProperty(stage, 'requestFullscreen', {
      configurable: true,
      value: requestFullscreen,
    })

    await user.click(screen.getByRole('button', { name: /Полный экран/i }))
    expect(requestFullscreen).toHaveBeenCalledTimes(1)
  })

  it('applies 16:9 aspect ratio by default', () => {
    render(<Harness slides={[{ id: '1', content: <div>Слайд</div> }]} />)
    expect(screen.getByTestId('slide-stage')).toHaveStyle({ aspectRatio: '16 / 9' })
  })

  it('opens overview grid with O and jumps to a slide', async () => {
    const user = userEvent.setup()
    render(<Harness />)

    await user.keyboard('o')
    const overview = screen.getByTestId('overview-grid')
    expect(overview).toBeInTheDocument()

    await user.click(within(overview).getAllByRole('button')[2])
    expect(screen.queryByTestId('overview-grid')).not.toBeInTheDocument()
    expect(screen.getByText('Слайд два')).toBeInTheDocument()
  })

  it('shows laser when armed and mouse moves', async () => {
    const user = userEvent.setup()
    render(<Harness slides={[{ id: '1', content: <div>Слайд</div> }]} />)

    await user.click(screen.getByRole('button', { name: /Лазер/i }))
    await user.pointer({
      keys: '[MouseLeft>]',
      target: screen.getByTestId('slide-stage'),
      coords: { clientX: 40, clientY: 40 },
    })
    await user.pointer({
      target: screen.getByTestId('slide-stage'),
      coords: { clientX: 80, clientY: 60 },
    })

    expect(screen.getByTestId('laser-dot')).toBeInTheDocument()
  })
})
