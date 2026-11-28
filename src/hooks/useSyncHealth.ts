import { useEffect, useState } from 'react'
import { syncBaseUrl } from '../lib/slideSync'

export type SyncHealth = 'checking' | 'online' | 'offline'

export function useSyncHealth(intervalMs = 20_000): SyncHealth {
  const [status, setStatus] = useState<SyncHealth>('checking')

  useEffect(() => {
    let active = true

    const check = async () => {
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        if (active) setStatus('offline')
        return
      }
      try {
        const res = await fetch(`${syncBaseUrl()}/health`, { cache: 'no-store' })
        if (!active) return
        setStatus(res.ok ? 'online' : 'offline')
      } catch {
        if (active) setStatus('offline')
      }
    }

    void check()
    const id = window.setInterval(() => void check(), intervalMs)
    const onOnline = () => void check()
    const onOffline = () => {
      if (active) setStatus('offline')
    }

    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)
    return () => {
      active = false
      window.clearInterval(id)
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
    }
  }, [intervalMs])

  return status
}
