import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6">
      <h1 className="font-display text-4xl font-medium">Презентация не найдена</h1>
      <p className="mt-3 text-muted">Проверь ссылку или вернись к списку.</p>
      <Link to="/" className="mt-8 text-accent hover:underline">
        ← Все презентации
      </Link>
    </main>
  )
}
