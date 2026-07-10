import type { Artwork, Category, SizeCategory } from '../data/artworks'

export type SortKey =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'title-asc'
  | 'newest'
  | 'oldest'

export const SORT_LABELS: Record<SortKey, string> = {
  featured: 'Featured',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
  'title-asc': 'Title: A–Z',
  newest: 'Newest First',
  oldest: 'Oldest First',
}

export interface Filters {
  search: string
  categories: Category[]
  sizes: SizeCategory[]
  minPrice: number
  maxPrice: number
  hideNFS: boolean
  sort: SortKey
}

export const PRICE_MIN = 800
export const PRICE_MAX = 15000

export const DEFAULT_FILTERS: Filters = {
  search: '',
  categories: [],
  sizes: [],
  minPrice: PRICE_MIN,
  maxPrice: PRICE_MAX,
  hideNFS: false,
  sort: 'featured',
}

function yearSortValue(year: string): number {
  const match = /\d{4}/.exec(year)
  return match ? Number(match[0]) : 0
}

export function applyFilters(items: Artwork[], filters: Filters): Artwork[] {
  const search = filters.search.trim().toLowerCase()

  let result = items.filter((a) => {
    if (search && !a.title.toLowerCase().includes(search)) return false
    if (filters.categories.length && !filters.categories.includes(a.category))
      return false
    if (filters.sizes.length && !filters.sizes.includes(a.sizeCategory))
      return false
    if (filters.hideNFS && !a.available) return false
    if (a.forSale && a.price !== null) {
      if (a.price < filters.minPrice || a.price > filters.maxPrice) return false
    } else if (filters.minPrice > PRICE_MIN) {
      return false
    }
    return true
  })

  result = [...result]
  switch (filters.sort) {
    case 'price-asc':
      result.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity))
      break
    case 'price-desc':
      result.sort((a, b) => (b.price ?? -1) - (a.price ?? -1))
      break
    case 'title-asc':
      result.sort((a, b) => a.title.localeCompare(b.title))
      break
    case 'newest':
      result.sort((a, b) => yearSortValue(b.year) - yearSortValue(a.year))
      break
    case 'oldest':
      result.sort((a, b) => yearSortValue(a.year) - yearSortValue(b.year))
      break
    default:
      break
  }
  return result
}
