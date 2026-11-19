import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { NotesPage } from './NotesPage'

describe('NotesPage', () => {
  it('shows talk text for the jargon deck and advances', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/p/kompyuternyy-zhargon/notes?s=1']}>
        <Routes>
          <Route path="/p/:slug/notes" element={<NotesPage />} />
        </Routes>
      </MemoryRouter>,
    )

    expect(await screen.findByText(/Кочергин Александр Сергеевич/)).toBeInTheDocument()
    expect(screen.getByText('Титул')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Далее/i }))
    expect(screen.getByText('План')).toBeInTheDocument()
    expect(screen.getByText(/Сначала разберём базовые понятия/)).toBeInTheDocument()
  })
})

