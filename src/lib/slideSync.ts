export type SyncState = {
  index: number
  updatedAt: number
  slug: string
  empty?: boolean
  now?: number
  peers?: PeerBeats
}

export type LinkRole = 'phone' | 'projector'

export type LinkLamp = 'connecting' | 'live' | 'down'

export type PeerBeats = {
  projector: number
  phone: number
}

const FRESH_MS = 6000

export function emptyPeers(): PeerBeats {
  return { projector: 0, phone: 0 }
}

/** Green when the other screen pinged recently, yellow while we wait, red if the sync API is down. */
export function lampFromPeer(
  peers: PeerBeats | undefined,
  role: LinkRole,
  online: boolean,
  serverNow: number,
  freshMs = FRESH_MS,
): LinkLamp {
  if (!online) return 'down'
  const beats = peers ?? emptyPeers()
  const other = role === 'phone' ? beats.projector : beats.phone
  if (other > 0 && serverNow - other <= freshMs) return 'live'
  return 'connecting'
}

const DEFAULT_BASE = '/api/sync'

export function syncBaseUrl(): string {
  return import.meta.env.VITE_SYNC_BASE ?? DEFAULT_BASE
}

export async function fetchRoom(roomId: string): Promise<SyncState> {
  const res = await fetch(`${syncBaseUrl()}/room/${encodeURIComponent(roomId)}`, {
    cache: 'no-store',
  })
  if (!res.ok) throw new Error(`sync get failed: ${res.status}`)
  return (await res.json()) as SyncState
}

export async function publishRoom(
  roomId: string,
  index: number,
  slug: string,
): Promise<SyncState> {
  const res = await fetch(`${syncBaseUrl()}/room/${encodeURIComponent(roomId)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ index, slug }),
  })
  if (!res.ok) throw new Error(`sync put failed: ${res.status}`)
  return (await res.json()) as SyncState
}

/** Poll room and call onRemote when remote index is newer than lastSeen. */
export function subscribeRoom(
  roomId: string,
  onRemote: (state: SyncState) => void,
  options?: { intervalMs?: number },
): () => void {
  let stopped = false
  let lastSeen = 0
  const intervalMs = options?.intervalMs ?? 450

  const tick = async () => {
    if (stopped) return
    try {
      const state = await fetchRoom(roomId)
      if (stopped) return
      if (!state.empty && state.updatedAt > lastSeen) {
        lastSeen = state.updatedAt
        onRemote(state)
      }
    } catch {
      // offline / sync down — keep local navigation working
    }
  }

  void tick()
  const id = window.setInterval(() => void tick(), intervalMs)
  return () => {
    stopped = true
    window.clearInterval(id)
  }
}

export function markPublished(updatedAt: number): number {
  return updatedAt
}

export async function publishPresence(roomId: string, role: LinkRole): Promise<SyncState> {
  const res = await fetch(`${syncBaseUrl()}/room/${encodeURIComponent(roomId)}/presence`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    cache: 'no-store',
    body: JSON.stringify({ role }),
  })
  if (!res.ok) throw new Error(`presence put failed: ${res.status}`)
  return (await res.json()) as SyncState
}
