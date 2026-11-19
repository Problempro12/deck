import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import { fetchRoom, publishRoom } from '../lib/slideSync'

describe('slideSync API helpers', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo, init?: RequestInit) => {
        const url = String(input)
        if (init?.method === 'PUT') {
          const body = JSON.parse(String(init.body))
          return {
            ok: true,
            json: async () => ({
              index: body.index,
              updatedAt: 100,
              slug: body.slug,
            }),
          }
        }
        if (url.includes('/room/demo')) {
          return {
            ok: true,
            json: async () => ({ index: 2, updatedAt: 50, slug: 'demo', empty: false }),
          }
        }
        return { ok: false, status: 500 }
      }),
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('fetches room state', async () => {
    const state = await fetchRoom('demo')
    expect(state.index).toBe(2)
  })

  it('publishes room state', async () => {
    const state = await publishRoom('demo', 3, 'demo')
    expect(state.index).toBe(3)
    expect(fetch).toHaveBeenCalled()
  })
})
