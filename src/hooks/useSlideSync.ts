import { useCallback, useEffect, useRef } from 'react'
import { publishRoom, subscribeRoom } from '../lib/slideSync'

/**
 * Keeps local slide index in sync with a shared room (phone ↔ projector).
 * Room id is usually the deck slug.
 */
export function useSlideSync(options: {
  roomId: string
  slug: string
  index: number
  enabled?: boolean
  onRemoteIndex: (index: number) => void
}) {
  const { roomId, slug, index, enabled = true, onRemoteIndex } = options
  const lastPublishedAt = useRef(0)
  const applyingRemote = useRef(false)
  const onRemoteRef = useRef(onRemoteIndex)
  onRemoteRef.current = onRemoteIndex

  const publish = useCallback(
    async (nextIndex: number) => {
      if (!enabled || !roomId) return
      try {
        const state = await publishRoom(roomId, nextIndex, slug)
        lastPublishedAt.current = state.updatedAt
      } catch {
        // ignore
      }
    },
    [enabled, roomId, slug],
  )

  // Publish when local index changes (skip echo from remote apply)
  useEffect(() => {
    if (!enabled || !roomId) return
    if (applyingRemote.current) {
      applyingRemote.current = false
      return
    }
    void publish(index)
  }, [enabled, index, publish, roomId])

  // Subscribe to remote changes
  useEffect(() => {
    if (!enabled || !roomId) return

    return subscribeRoom(roomId, (state) => {
      if (state.updatedAt <= lastPublishedAt.current) return
      lastPublishedAt.current = state.updatedAt
      applyingRemote.current = true
      onRemoteRef.current(state.index)
    })
  }, [enabled, roomId])
}
