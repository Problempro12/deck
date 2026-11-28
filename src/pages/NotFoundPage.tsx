import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center bg-ink px-6 text-paper">
      <p className="font-mono text-xs text-accent">404</p>
      <h1 className="font-display mt-4 text-4xl font-medium tracking-tight">Презентация не найдена</h1>
      <p className="mt-3 text-paper-dim">Проверь ссылку или вернись к очереди</p>
      <Link
        to="/"
        className="mt-8 inline-flex w-fit rounded-md bg-paper px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-paper/90"
      >
        К очереди
      </Link>
    </main>
  )
}
