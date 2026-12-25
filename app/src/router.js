import { useSyncExternalStore } from 'react'

// Routes are wireframe numbers: #/02.1.4 shows 02.1.4-Upload-Record.png.
// "?go" marks arrival from inside a flow, so processing screens move on by themselves.
const subscribe = (notify) => {
  window.addEventListener('hashchange', notify)
  return () => window.removeEventListener('hashchange', notify)
}

export function useRoute() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  const [id, flag] = hash.replace(/^#\/?/, '').split('?')
  return { id, go: flag === 'go' }
}

export const href = (id) => `#/${id}`

export const navigate = (id) => {
  window.location.hash = `/${id}`
}
