import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { CatalogPage } from './CatalogPage'

describe('CatalogPage', () => {
  it('shows presentation titles and dates in the cue sheet', () => {
    render(
      <MemoryRouter>
        <CatalogPage />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: /Колоды/i })).toBeInTheDocument()
    expect(screen.getByText('Компьютерный жаргон')).toBeInTheDocument()
    expect(screen.getByText('Добро пожаловать в Deck')).toBeInTheDocument()
    expect(screen.getAllByText(/2026/).length).toBeGreaterThanOrEqual(2)
    expect(screen.getByText('01')).toBeInTheDocument()
    const talks = screen.getAllByRole('link', { name: 'Доклад' })
    expect(talks[0]).toHaveAttribute('href', '/p/speranskiy-arakcheev/notes?s=1')
    expect(screen.getByRole('link', { name: /Сперанский/ })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Александра I/ })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Наука и культура/ })).toBeInTheDocument()
    expect(talks.some((link) => link.getAttribute('href') === '/p/kompyuternyy-zhargon/notes?s=1')).toBe(
      true,
    )
    expect(
      screen.getByRole('link', { name: /Экономические последствия/ }),
    ).toBeInTheDocument()
  })
})


