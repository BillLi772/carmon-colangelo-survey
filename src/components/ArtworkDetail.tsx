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

  const details = [artwork.medium, artwork.dimensions]
    .filter(Boolean)
    .concat(artwork.edition ? [artwork.edition] : [])
    .join(' · ')

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#ffffff]">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2 px-5 py-4 sm:px-8">
        <div className="min-w-0 pr-6">
          <h2 className="font-serif text-xl italic leading-tight text-[#1a1816] sm:text-2xl">
            {artwork.title}
            <span className="ml-2 text-base not-italic text-[#8a8378]">{artwork.year}</span>
          </h2>
          <p className="mt-1 max-w-2xl text-[12px] leading-snug text-[#8a8378]">{details}</p>
        </div>

        <div className="flex items-center gap-5">
          <span className="font-serif text-lg text-[#1a1816]">{artwork.priceLabel}</span>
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
            className="hidden text-sm text-[#1a1816] underline underline-offset-4 hover:text-[#8a8378] sm:inline"
          >
            Inquire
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
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-6 sm:px-10 sm:pb-10">
        <img
          key={artwork.id}
          src={`/images/${artwork.image}`}
          alt={artwork.title}
          className="h-full w-full object-contain"
        />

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

      <a
        href={mailtoHref}
        className="border-t border-black/10 px-5 py-3 text-center text-sm text-[#1a1816] underline underline-offset-4 sm:hidden"
      >
        Inquire about this piece
      </a>
    </div>
  )
}
