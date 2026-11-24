import { useEffect, useState } from 'react'
import { lampFromPeer, publishPresence, type LinkLamp, type LinkRole } from '../lib/slideSync'

const PING_MS = 2000

/** Phone watches the computer; the computer only announces that the deck is open. */
export function useLinkLamp(roomId: string, role: LinkRole, enabled = true): LinkLamp {
  const [lamp, setLamp] = useState<LinkLamp>('connecting')

  useEffect(() => {
    if (!enabled || !roomId) return

    let stopped = false
    let fails = 0

    const tick = async () => {
      try {
        const state = await publishPresence(roomId, role)
        if (stopped) return
        fails = 0
        setLamp(lampFromPeer(state.peers, role, true, state.now ?? Date.now()))
      } catch {
        fails += 1
        if (!stopped && fails >= 2) setLamp('down')
      }
    }

    void tick()
    const id = window.setInterval(() => void tick(), PING_MS)
    return () => {
      stopped = true
      window.clearInterval(id)
    }
  }, [enabled, role, roomId])

  return lamp
}
