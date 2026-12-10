import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { LAST_VISIT_KEY, writeLastVisit } from '../lib/lastVisit'
import { PINNED_DECKS_KEY } from '../lib/pinnedDecks'
import { CatalogPage } from './CatalogPage'

afterEach(() => {
  localStorage.removeItem(LAST_VISIT_KEY)
  localStorage.removeItem(PINNED_DECKS_KEY)
})

describe('CatalogPage', () => {
  it('shows presentation titles, dates and subject shelves', () => {
    render(
      <MemoryRouter>
        <CatalogPage />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: /^Deck$/i })).toBeInTheDocument()
    expect(screen.getByText(/Презентации для проектора/i)).toBeInTheDocument()
    expect(screen.getByText('Кочергин Александр')).toBeInTheDocument()
    const auvroLinks = screen.getAllByRole('link', { name: /auvro/i })
    expect(auvroLinks.some((link) => link.getAttribute('href') === 'https://auvro.ru')).toBe(true)
    expect(screen.getByRole('link', { name: /hello@auvro\.ru/i })).toHaveAttribute(
      'href',
      'mailto:hello@auvro.ru',
    )
    expect(screen.getByRole('heading', { name: 'История России' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Экономика' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Искусственный интеллект' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Демо' })).toBeInTheDocument()
    expect(screen.getByText('Компьютерный жаргон')).toBeInTheDocument()
    expect(screen.getByText('Добро пожаловать в Deck')).toBeInTheDocument()
    expect(screen.getByText('AI4Science и AI4Education')).toBeInTheDocument()
    expect(screen.getAllByText(/2026/).length).toBeGreaterThanOrEqual(2)
    expect(screen.getAllByText('01').length).toBeGreaterThanOrEqual(1)
    const talks = screen.getAllByRole('link', { name: 'Доклад' })
    expect(talks[0]).toHaveAttribute('href', '/p/speranskiy-arakcheev/notes?s=1')
    expect(screen.getByRole('link', { name: /Технология знакомства/ })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Президент Российской Федерации/ })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Сперанский/ })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Александра I/ })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Наука и культура/ })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /AI4Science/ })).toHaveAttribute(
      'href',
      '/p/ai4science-education?s=1',
    )
    expect(talks.some((link) => link.getAttribute('href') === '/p/kompyuternyy-zhargon/notes?s=1')).toBe(
      true,
    )
    expect(
      screen.getByRole('link', { name: /Экономические последствия/ }),
    ).toBeInTheDocument()
    expect(screen.getAllByText(/\d+ слайд/).length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText(/Кочергин А\. С\./).length).toBeGreaterThanOrEqual(1)
  })

  it('filters the queue by subject chip', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <CatalogPage />
      </MemoryRouter>,
    )

    await user.click(screen.getByRole('button', { name: 'Экономика' }))
    expect(screen.getByRole('link', { name: /Экономические последствия/ })).toBeInTheDocument()
    expect(screen.queryByText('Добро пожаловать в Deck')).not.toBeInTheDocument()
    expect(screen.queryByText('Компьютерный жаргон')).not.toBeInTheDocument()
  })

  it('filters by subject name in search', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <CatalogPage />
      </MemoryRouter>,
    )

    await user.type(screen.getByPlaceholderText(/Название, автор или предмет/i), 'риторика')
    expect(screen.getByText('Технология знакомства')).toBeInTheDocument()
    expect(screen.queryByText('Добро пожаловать в Deck')).not.toBeInTheDocument()
  })

  it('shows continue when last visit matches a deck', () => {
    writeLastVisit({ slug: 'welcome', slide: 2, at: Date.now() })
    render(
      <MemoryRouter>
        <CatalogPage />
      </MemoryRouter>,
    )

    const cont = screen.getByRole('link', { name: /Продолжить/i })
    expect(cont).toHaveAttribute('href', '/p/welcome?s=2')
  })

  it('hides continue for unknown slug', () => {
    writeLastVisit({ slug: 'missing-deck', slide: 1, at: Date.now() })
    render(
      <MemoryRouter>
        <CatalogPage />
      </MemoryRouter>,
    )

    expect(screen.queryByRole('link', { name: /Продолжить/i })).not.toBeInTheDocument()
  })

  it('filters the queue by title', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <CatalogPage />
      </MemoryRouter>,
    )

    await user.type(screen.getByPlaceholderText(/Название, автор или предмет/i), 'жаргон')
    expect(screen.getByText('Компьютерный жаргон')).toBeInTheDocument()
    expect(screen.queryByText('Добро пожаловать в Deck')).not.toBeInTheDocument()

    await user.clear(screen.getByPlaceholderText(/Название, автор или предмет/i))
    await user.type(screen.getByPlaceholderText(/Название, автор или предмет/i), 'zzz-нет-такого')
    expect(screen.getByText('Ничего')).toBeInTheDocument()
  })

  it('switches between list and grid views', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <CatalogPage />
      </MemoryRouter>,
    )

    const listBtn = screen.getByRole('button', { name: 'Список' })
    const gridBtn = screen.getByRole('button', { name: 'Плитки' })
    expect(listBtn).toHaveAttribute('aria-pressed', 'true')
    expect(gridBtn).toHaveAttribute('aria-pressed', 'false')

    await user.click(gridBtn)
    expect(gridBtn).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('Компьютерный жаргон')).toBeInTheDocument()
  })

  it('pins a deck into the pinned shelf', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <CatalogPage />
      </MemoryRouter>,
    )

    const pinBtn = screen.getByRole('button', { name: /Закрепить Компьютерный жаргон/i })
    await user.click(pinBtn)

    expect(screen.getByRole('heading', { name: 'Закреплено' })).toBeInTheDocument()
    const talks = screen.getAllByRole('link', { name: 'Доклад' })
    expect(talks[0]).toHaveAttribute('href', '/p/kompyuternyy-zhargon/notes?s=1')
    expect(screen.getByRole('button', { name: /Открепить Компьютерный жаргон/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })
})
