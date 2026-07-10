import { useMemo, useState } from 'react'
import { artworks } from './data/artworks'
import { applyFilters, DEFAULT_FILTERS, type Filters } from './lib/filters'
import { useViewingList } from './lib/useViewingList'
import { useColumnCount, distributeIntoColumns } from './lib/useColumnCount'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { FilterBar } from './components/FilterBar'
import { ArtworkCard } from './components/ArtworkCard'
import { ArtworkDetail } from './components/ArtworkDetail'
import { ViewingListDrawer } from './components/ViewingListDrawer'

export default function App() {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [viewingListOpen, setViewingListOpen] = useState(false)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const viewingList = useViewingList()

  const filtered = useMemo(() => applyFilters(artworks, filters), [filters])
  const savedArtworks = useMemo(
    () => artworks.filter((a) => viewingList.ids.includes(a.id)),
    [viewingList.ids],
  )

  const activeIndex = activeId ? artworks.findIndex((a) => a.id === activeId) : -1
  const activeArtwork = activeIndex >= 0 ? artworks[activeIndex] : null

  const columnCount = useColumnCount(2, 3)
  const columns = useMemo(() => distributeIntoColumns(filtered, columnCount), [filtered, columnCount])

  return (
    <div className="min-h-screen bg-[#ffffff]">
      <Header
        savedCount={viewingList.ids.length}
        onOpenViewingList={() => setViewingListOpen(true)}
        onOpenFilters={() => setMobileFiltersOpen(true)}
      />

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="flex gap-10">
          <div className="hidden w-56 shrink-0 lg:block">
            <div className="sticky top-8">
              <FilterBar filters={filters} onChange={setFilters} resultCount={filtered.length} />
            </div>
          </div>

          <div className="min-w-0 flex-1">
            {filtered.length === 0 ? (
              <p className="py-20 text-center text-sm text-[#6b6459]">
                No works match your filters. Try clearing a filter.
              </p>
            ) : (
              <div className="flex gap-5">
                {columns.map((column, i) => (
                  <div key={i} className="flex min-w-0 flex-1 flex-col gap-5">
                    {column.map((artwork) => (
                      <ArtworkCard
                        key={artwork.id}
                        artwork={artwork}
                        saved={viewingList.has(artwork.id)}
                        onToggleSaved={() => viewingList.toggle(artwork.id)}
                        onOpen={() => setActiveId(artwork.id)}
                      />
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-40 flex justify-end bg-black/40 backdrop-blur-sm lg:hidden">
          <div
            className="h-full w-full max-w-xs overflow-y-auto bg-[#ffffff] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-lg italic text-[#1a1816]">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-black/5"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-[#1a1816]" strokeWidth={1.8} fill="none">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <FilterBar filters={filters} onChange={setFilters} resultCount={filtered.length} />
          </div>
          <div className="flex-1" onClick={() => setMobileFiltersOpen(false)} />
        </div>
      )}

      {activeArtwork && (
        <ArtworkDetail
          artwork={activeArtwork}
          saved={viewingList.has(activeArtwork.id)}
          onToggleSaved={() => viewingList.toggle(activeArtwork.id)}
          onClose={() => setActiveId(null)}
          onPrev={activeIndex > 0 ? () => setActiveId(artworks[activeIndex - 1].id) : undefined}
          onNext={
            activeIndex < artworks.length - 1 ? () => setActiveId(artworks[activeIndex + 1].id) : undefined
          }
        />
      )}

      <ViewingListDrawer
        open={viewingListOpen}
        onClose={() => setViewingListOpen(false)}
        items={savedArtworks}
        onRemove={viewingList.remove}
        onClear={viewingList.clear}
        onOpenArtwork={(a) => {
          setViewingListOpen(false)
          setActiveId(a.id)
        }}
      />
    </div>
  )
}
