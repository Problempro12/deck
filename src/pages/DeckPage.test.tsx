import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { LAST_VISIT_KEY, readLastVisit } from '../lib/lastVisit'
import { DeckPage } from './DeckPage'

afterEach(() => {
  localStorage.removeItem(LAST_VISIT_KEY)
})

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

  it('remembers the opened slide in localStorage', async () => {
    render(
      <MemoryRouter initialEntries={['/p/welcome?s=2']}>
        <Routes>
          <Route path="/p/:slug" element={<DeckPage />} />
        </Routes>
      </MemoryRouter>,
    )

    expect(await screen.findByText('Управление со сцены')).toBeInTheDocument()
    const visit = readLastVisit()
    expect(visit?.slug).toBe('welcome')
    expect(visit?.slide).toBe(2)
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


