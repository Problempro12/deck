#!/usr/bin/env node
/**
 * Tiny in-memory slide sync for deck.kpit.pw
 * GET  /health
 * GET  /room/:id
 * PUT  /room/:id  { index: number, slug?: string }
 */
import http from 'node:http'

const PORT = Number(process.env.PORT || 8791)
const TTL_MS = 1000 * 60 * 60 * 6 // 6 hours

/** @type {Map<string, { index: number, updatedAt: number, slug: string }>} */
const rooms = new Map()

function json(res, status, body) {
  const payload = JSON.stringify(body)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,PUT,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  })
  res.end(payload)
}

function clean() {
  const now = Date.now()
  for (const [id, state] of rooms) {
    if (now - state.updatedAt > TTL_MS) rooms.delete(id)
  }
}

setInterval(clean, 60_000).unref()

const server = http.createServer(async (req, res) => {
  if (!req.url || !req.method) {
    json(res, 400, { error: 'bad request' })
    return
  }

  if (req.method === 'OPTIONS') {
    json(res, 204, {})
    return
  }

  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`)

  if (req.method === 'GET' && url.pathname === '/health') {
    json(res, 200, { ok: true, rooms: rooms.size })
    return
  }

  const match = url.pathname.match(/^\/room\/([a-zA-Z0-9_-]{1,64})$/)
  if (!match) {
    json(res, 404, { error: 'not found' })
    return
  }

  const id = match[1].toLowerCase()

  if (req.method === 'GET') {
    const state = rooms.get(id)
    if (!state) {
      json(res, 200, { index: 0, updatedAt: 0, slug: '', empty: true })
      return
    }
    json(res, 200, { ...state, empty: false })
    return
  }

  if (req.method === 'PUT') {
    const chunks = []
    for await (const chunk of req) chunks.push(chunk)
    let body
    try {
      body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
    } catch {
      json(res, 400, { error: 'invalid json' })
      return
    }

    const index = Number(body.index)
    if (!Number.isInteger(index) || index < 0 || index > 500) {
      json(res, 400, { error: 'invalid index' })
      return
    }

    const state = {
      index,
      updatedAt: Date.now(),
      slug: typeof body.slug === 'string' ? body.slug.slice(0, 80) : '',
    }
    rooms.set(id, state)
    json(res, 200, state)
    return
  }

  json(res, 405, { error: 'method not allowed' })
})

server.listen(PORT, '127.0.0.1', () => {
  console.log(`deck-slide-sync on 127.0.0.1:${PORT}`)
})
