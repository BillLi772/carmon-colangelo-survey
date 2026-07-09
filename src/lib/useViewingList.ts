import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'colangelo-viewing-list'

function readStored(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

export function useViewingList() {
  const [ids, setIds] = useState<string[]>(() => readStored())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
  }, [ids])

  const toggle = useCallback((id: string) => {
    setIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }, [])

  const remove = useCallback((id: string) => {
    setIds((prev) => prev.filter((x) => x !== id))
  }, [])

  const clear = useCallback(() => setIds([]), [])

  const has = useCallback((id: string) => ids.includes(id), [ids])

  return { ids, toggle, remove, clear, has }
}
