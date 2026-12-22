import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

// false on the server and during hydration, true afterwards
export default function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
}
