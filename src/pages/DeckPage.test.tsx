import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { DeckPage } from './DeckPage'

describe('DeckPage deep-link', () => {
  it('opens the slide from ?s=', async () => {
    render(
      <MemoryRouter initialEntries={['/p/welcome?s=2']}>
        <Routes>
          <Route path="/p/:slug" element={<DeckPage />} />
        </Routes>
      </MemoryRouter>,
    )

    expect(await screen.findByText('Управление со сцены')).toBeInTheDocument()
    expect(screen.getByText(/02\s*\/\s*04/)).toBeInTheDocument()
  })

  it('updates ?s= when navigating', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/p/welcome?s=1']}>
        <Routes>
          <Route path="/p/:slug" element={<DeckPage />} />
        </Routes>
      </MemoryRouter>,
    )

    await user.click(await screen.findByRole('button', { name: 'Далее' }))
    expect(screen.getByText(/02\s*\/\s*04/)).toBeInTheDocument()
  })
})


