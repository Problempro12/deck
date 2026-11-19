import '@testing-library/jest-dom/vitest'
import { vi } from 'vitest'

// Default sync API stub so Notes/Deck pages don't fail offline in tests
vi.stubGlobal(
  'fetch',
  vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input)
    if (url.includes('/api/sync/') || url.includes('/room/')) {
      const body = init?.body ? JSON.parse(String(init.body)) : null
      return {
        ok: true,
        json: async () => ({
          index: body?.index ?? 0,
          updatedAt: Date.now(),
          slug: body?.slug ?? '',
          empty: !body,
        }),
      }
    }
    return {
      ok: false,
      status: 404,
      json: async () => ({}),
    }
  }),
)
