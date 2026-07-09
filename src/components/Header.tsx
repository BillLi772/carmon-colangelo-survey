import { EXHIBITION } from '../data/artworks'

interface Props {
  savedCount: number
  onOpenViewingList: () => void
  onOpenFilters: () => void
}

export function Header({ savedCount, onOpenViewingList, onOpenFilters }: Props) {
  return (
    <header className="sticky top-0 z-30 bg-[#faf9f6]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4 sm:px-8">
        <div className="min-w-0">
          <p className="truncate text-[10px] font-medium uppercase tracking-[0.15em] text-[#8a8378] sm:text-[11px] sm:tracking-[0.2em]">
            {EXHIBITION.gallery}
          </p>
          <p className="truncate font-serif text-base italic leading-tight text-[#1a1816] sm:text-xl">
            {EXHIBITION.title}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-5 text-sm text-[#1a1816]">
          <button
            type="button"
            onClick={onOpenFilters}
            className="underline-offset-4 hover:underline lg:hidden"
          >
            Filters
          </button>
          <button
            type="button"
            onClick={onOpenViewingList}
            className="flex items-center gap-1.5 underline-offset-4 hover:underline"
          >
            <svg
              viewBox="0 0 24 24"
              className={savedCount > 0 ? 'h-4 w-4 fill-[#a34131] stroke-[#a34131]' : 'h-4 w-4 fill-none stroke-current'}
              strokeWidth={1.5}
            >
              <path d="M12 20.5s-7.5-4.6-10-9.2C.5 8 1.8 4.5 5 3.4c2.2-.7 4.4.2 5.6 2 .4.6.7 1.1 1.4 1.1s1-.5 1.4-1.1c1.2-1.8 3.4-2.7 5.6-2 3.2 1.1 4.5 4.6 3 7.9-2.5 4.6-10 9.2-10 9.2Z" />
            </svg>
            <span className="hidden sm:inline">Viewing List</span>
            {savedCount > 0 && <span>({savedCount})</span>}
          </button>
        </div>
      </div>
    </header>
  )
}
