import type { Artwork } from '../data/artworks'
import { IMAGE_DIMENSIONS } from '../data/imageDimensions'

interface Props {
  artwork: Artwork
  saved: boolean
  onToggleSaved: () => void
  onOpen: () => void
}

// These images have been reported as intermittently failing to paint on load;
// force them to the front of the browser's decode/paint queue.
const PRIORITY_LOAD_IMAGES = new Set([
  'new.jpg',
  'eye-spy-composition-1.jpg',
  'eye-spy-composition-2.jpg',
  'see.jpg',
])

export function ArtworkCard({ artwork, saved, onToggleSaved, onOpen }: Props) {
  const [width, height] = IMAGE_DIMENSIONS[artwork.image] ?? [4, 5]
  const isPriority = PRIORITY_LOAD_IMAGES.has(artwork.image)

  return (
    <div className="group relative">
      <div
        role="button"
        tabIndex={0}
        onClick={onOpen}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onOpen()
        }}
        className="relative cursor-pointer overflow-hidden bg-[#ffffff]"
      >
        <img
          src={`/images/${artwork.image}`}
          alt={artwork.title}
          width={width}
          height={height}
          decoding="async"
          fetchPriority={isPriority ? 'high' : undefined}
          className="block w-full transition duration-500 ease-out group-hover:scale-[1.02]"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onToggleSaved()
          }}
          aria-pressed={saved}
          aria-label={saved ? 'Remove from viewing list' : 'Add to viewing list'}
          className={`absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center transition-opacity duration-200 ${
            saved ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className={`h-[17px] w-[17px] drop-shadow-sm ${
              saved ? 'fill-[#e8e4da] stroke-[#e8e4da]' : 'fill-none stroke-white'
            }`}
            strokeWidth={1.5}
          >
            <path d="M12 20.5s-7.5-4.6-10-9.2C.5 8 1.8 4.5 5 3.4c2.2-.7 4.4.2 5.6 2 .4.6.7 1.1 1.4 1.1s1-.5 1.4-1.1c1.2-1.8 3.4-2.7 5.6-2 3.2 1.1 4.5 4.6 3 7.9-2.5 4.6-10 9.2-10 9.2Z" />
          </svg>
        </button>

        {!artwork.forSale && (
          <span className="absolute left-2.5 top-2.5 text-[10px] font-medium uppercase tracking-wider text-white drop-shadow-sm">
            Not for Sale
          </span>
        )}
      </div>

      <button type="button" onClick={onOpen} className="mt-2 block text-left">
        <p className="font-serif text-[15px] italic leading-snug text-[#1a1816]">
          {artwork.title}
          <span className="ml-1.5 font-sans text-[12px] not-italic text-[#8a8378]">{artwork.year}</span>
        </p>
        <p className="mt-0.5 text-[12px] leading-snug text-[#8a8378]">
          {artwork.medium} · {artwork.dimensions}
        </p>
        <p className="mt-0.5 text-[12px] font-medium text-[#1a1816]">{artwork.priceLabel}</p>
      </button>
    </div>
  )
}
