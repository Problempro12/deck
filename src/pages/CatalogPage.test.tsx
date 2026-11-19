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
    expect(screen.getByRole('link', { name: 'Доклад' })).toHaveAttribute(
      'href',
      '/p/kompyuternyy-zhargon/notes?s=1',
    )
  })
})


