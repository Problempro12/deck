import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SlideStage } from './SlideStage'

describe('SlideStage', () => {
  it('navigates to next and previous slides', async () => {
    const user = userEvent.setup()
    render(
      <SlideStage
        title="Тест"
        slides={[
          { id: '1', content: <div>Слайд один</div> },
          { id: '2', content: <div>Слайд два</div> },
        ]}
      />,
    )

    expect(screen.getByText('Слайд один')).toBeInTheDocument()
    expect(screen.getByText('1 / 2')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Далее' }))
    expect(screen.getByText('Слайд два')).toBeInTheDocument()
    expect(screen.getByText('2 / 2')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Назад' }))
    expect(screen.getByText('Слайд один')).toBeInTheDocument()
  })

  it('requests fullscreen on the stage root', async () => {
    const user = userEvent.setup()
    const requestFullscreen = vi.fn().mockResolvedValue(undefined)

    render(
      <SlideStage
        title="Тест"
        slides={[{ id: '1', content: <div>Слайд</div> }]}
      />,
    )

    const stage = screen.getByTestId('slide-stage')
    Object.defineProperty(stage, 'requestFullscreen', {
      configurable: true,
      value: requestFullscreen,
    })

    await user.click(screen.getByRole('button', { name: /Полный экран/i }))
    expect(requestFullscreen).toHaveBeenCalledTimes(1)
  })

  it('applies 16:9 aspect ratio by default', () => {
    render(
      <SlideStage
        title="Тест"
        slides={[{ id: '1', content: <div>Слайд</div> }]}
      />,
    )

    expect(screen.getByTestId('slide-stage')).toHaveStyle({ aspectRatio: '16 / 9' })
  })
})
