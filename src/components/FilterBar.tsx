import type { Category, SizeCategory } from '../data/artworks'
import type { Filters, SortKey } from '../lib/filters'
import { DEFAULT_FILTERS, PRICE_MAX, PRICE_MIN, SORT_LABELS } from '../lib/filters'

interface Props {
  filters: Filters
  onChange: (next: Filters) => void
  resultCount: number
}

const CATEGORY_OPTIONS: { value: Category; label: string }[] = [
  { value: 'painting', label: 'Painting' },
  { value: 'digital-print', label: 'Archival / Digital Print' },
  { value: 'print', label: 'Printmaking' },
  { value: 'work-on-paper', label: 'Work on Paper' },
  { value: 'other', label: 'Studio Material' },
]

const SIZE_OPTIONS: { value: SizeCategory; label: string; hint: string }[] = [
  { value: 'small', label: 'Small', hint: 'under 16"' },
  { value: 'medium', label: 'Medium', hint: '16"–40"' },
  { value: 'large', label: 'Large', hint: '40"–60"' },
  { value: 'oversized', label: 'Oversized', hint: 'over 60"' },
]

function formatPrice(n: number): string {
  return `$${n.toLocaleString('en-US')}`
}

export function FilterBar({ filters, onChange, resultCount }: Props) {
  const toggleIn = <T,>(arr: T[], value: T): T[] =>
    arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value]

  const hasActiveFilters =
    filters.search !== '' ||
    filters.categories.length > 0 ||
    filters.sizes.length > 0 ||
    filters.minPrice !== PRICE_MIN ||
    filters.maxPrice !== PRICE_MAX ||
    filters.hideNFS

  return (
    <div className="flex flex-col gap-7 text-[#1a1816]">
      <input
        type="text"
        value={filters.search}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
        placeholder="Search by title…"
        className="w-full border-b border-black/15 bg-transparent py-1.5 text-sm outline-none placeholder:text-[#a39d90] focus:border-black/40"
      />

      <div>
        <p className="mb-2 text-[11px] uppercase tracking-[0.12em] text-[#8a8378]">Sort by</p>
        <select
          value={filters.sort}
          onChange={(e) => onChange({ ...filters, sort: e.target.value as SortKey })}
          className="w-full cursor-pointer border-b border-black/15 bg-transparent py-1.5 text-sm outline-none focus:border-black/40"
        >
          {(Object.keys(SORT_LABELS) as SortKey[]).map((key) => (
            <option key={key} value={key}>
              {SORT_LABELS[key]}
            </option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className="mb-2 text-[11px] uppercase tracking-[0.12em] text-[#8a8378]">Medium</legend>
        <div className="flex flex-col gap-1.5">
          {CATEGORY_OPTIONS.map((opt) => (
            <label key={opt.value} className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={filters.categories.includes(opt.value)}
                onChange={() =>
                  onChange({ ...filters, categories: toggleIn(filters.categories, opt.value) })
                }
                className="h-3.5 w-3.5 accent-[#1a1816]"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-[11px] uppercase tracking-[0.12em] text-[#8a8378]">Size</legend>
        <div className="flex flex-col gap-1.5">
          {SIZE_OPTIONS.map((opt) => (
            <label key={opt.value} className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={filters.sizes.includes(opt.value)}
                onChange={() => onChange({ ...filters, sizes: toggleIn(filters.sizes, opt.value) })}
                className="h-3.5 w-3.5 accent-[#1a1816]"
              />
              {opt.label} <span className="text-[#a39d90]">({opt.hint})</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-[11px] uppercase tracking-[0.12em] text-[#8a8378]">Price</legend>
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between text-[13px]">
            <span>{formatPrice(filters.minPrice)}</span>
            <span>{formatPrice(filters.maxPrice)}</span>
          </div>
          <input
            type="range"
            min={PRICE_MIN}
            max={PRICE_MAX}
            step={100}
            value={filters.minPrice}
            onChange={(e) => {
              const value = Math.min(Number(e.target.value), filters.maxPrice)
              onChange({ ...filters, minPrice: value })
            }}
            className="w-full accent-[#1a1816]"
          />
          <input
            type="range"
            min={PRICE_MIN}
            max={PRICE_MAX}
            step={100}
            value={filters.maxPrice}
            onChange={(e) => {
              const value = Math.max(Number(e.target.value), filters.minPrice)
              onChange({ ...filters, maxPrice: value })
            }}
            className="w-full accent-[#1a1816]"
          />
        </div>
      </fieldset>

      <label className="flex cursor-pointer items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={filters.hideNFS}
          onChange={(e) => onChange({ ...filters, hideNFS: e.target.checked })}
          className="h-3.5 w-3.5 accent-[#1a1816]"
        />
        Only show available works
      </label>

      <div className="flex items-center justify-between text-xs text-[#8a8378]">
        <span>{resultCount} works</span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => onChange(DEFAULT_FILTERS)}
            className="text-[#1a1816] underline underline-offset-4"
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  )
}
