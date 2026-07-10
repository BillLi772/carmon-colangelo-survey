import { useEffect, useState } from 'react'

export function useColumnCount(mobileCount: number, desktopCount: number, breakpoint = 640): number {
  const [count, setCount] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth >= breakpoint ? desktopCount : mobileCount,
  )

  useEffect(() => {
    const mql = window.matchMedia(`(min-width: ${breakpoint}px)`)
    const update = () => setCount(mql.matches ? desktopCount : mobileCount)
    update()
    mql.addEventListener('change', update)
    return () => mql.removeEventListener('change', update)
  }, [mobileCount, desktopCount, breakpoint])

  return count
}

export function distributeIntoColumns<T>(items: T[], columnCount: number): T[][] {
  const columns: T[][] = Array.from({ length: columnCount }, () => [])
  items.forEach((item, i) => {
    columns[i % columnCount].push(item)
  })
  return columns
}
