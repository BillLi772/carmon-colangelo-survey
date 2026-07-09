import { useEffect } from 'react'
import type { Artwork } from '../data/artworks'
import { EXHIBITION } from '../data/artworks'

interface Props {
  artwork: Artwork
  saved: boolean
  onToggleSaved: () => void
  onClose: () => void
  onPrev?: () => void
  onNext?: () => void
}

export function ArtworkDetail({ artwork, saved, onToggleSaved, onClose, onPrev, onNext }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && onPrev) onPrev()
      if (e.key === 'ArrowRight' && onNext) onNext()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, onPrev, onNext])

  const mailtoHref = `mailto:${EXHIBITION.email}?subject=${encodeURIComponent(
    `Inquiry: "${artwork.title}" — ${EXHIBITION.title}`,
  )}&body=${encodeURIComponent(
    `Hello,\n\nI'd like to ask about the following piece ahead of my visit:\n\n${artwork.title} (${artwork.year})\n${artwork.medium}\n${artwork.dimensions}\n${artwork.priceLabel}\n\nThank you,\n`,
  )}`

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#ffffff] p-4 sm:p-10">
      <img
        key={artwork.id}
        src={`/images/${artwork.image}`}
        alt={artwork.title}
        className="h-full w-full object-contain"
      />

      <div className="absolute right-4 top-4 flex items-center gap-4 sm:right-8 sm:top-6">
        <button
          type="button"
          onClick={onToggleSaved}
          aria-pressed={saved}
          aria-label={saved ? 'Remove from viewing list' : 'Add to viewing list'}
          className="flex h-8 w-8 items-center justify-center"
        >
          <svg
            viewBox="0 0 24 24"
            className={`h-[19px] w-[19px] transition ${
              saved ? 'fill-[#a34131] stroke-[#a34131]' : 'fill-none stroke-[#1a1816]'
            }`}
            strokeWidth={1.5}
          >
            <path d="M12 20.5s-7.5-4.6-10-9.2C.5 8 1.8 4.5 5 3.4c2.2-.7 4.4.2 5.6 2 .4.6.7 1.1 1.4 1.1s1-.5 1.4-1.1c1.2-1.8 3.4-2.7 5.6-2 3.2 1.1 4.5 4.6 3 7.9-2.5 4.6-10 9.2-10 9.2Z" />
          </svg>
        </button>
        <a
          href={mailtoHref}
          aria-label="Inquire about this piece"
          className="flex h-8 w-8 items-center justify-center"
        >
          <svg viewBox="0 0 24 24" className="h-[19px] w-[19px] stroke-[#1a1816]" strokeWidth={1.5} fill="none">
            <path d="M3.5 6.5h17v11h-17z" strokeLinejoin="round" />
            <path d="M4 7l8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex h-8 w-8 items-center justify-center"
        >
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] stroke-[#1a1816]" strokeWidth={1.5} fill="none">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {onPrev && (
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous work"
          className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-[#1a1816] opacity-40 transition hover:opacity-100 sm:left-4"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-current" strokeWidth={1.3} fill="none">
            <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
      {onNext && (
        <button
          type="button"
          onClick={onNext}
          aria-label="Next work"
          className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-[#1a1816] opacity-40 transition hover:opacity-100 sm:right-4"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-current" strokeWidth={1.3} fill="none">
            <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
    </div>
  )
}
