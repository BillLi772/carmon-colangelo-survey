import { useEffect } from 'react'
import type { Artwork } from '../data/artworks'
import { EXHIBITION } from '../data/artworks'

interface Props {
  open: boolean
  onClose: () => void
  items: Artwork[]
  onRemove: (id: string) => void
  onClear: () => void
  onOpenArtwork: (artwork: Artwork) => void
}

export function ViewingListDrawer({ open, onClose, items, onRemove, onClear, onOpenArtwork }: Props) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const subtotal = items.reduce((sum, a) => sum + (a.price ?? 0), 0)
  const hasUnavailable = items.some((a) => !a.available)

  const mailBody = [
    `Hello,`,
    ``,
    `Ahead of my visit to Carmon Colangelo: 20-Year Survey, I'd like to see the following pieces in person:`,
    ``,
    ...items.map((a) => `• ${a.title} (${a.year}) — ${a.priceLabel}`),
    ``,
    items.length && !hasUnavailable ? `Estimated total: $${subtotal.toLocaleString('en-US')}` : ``,
    ``,
    `Thank you,`,
  ]
    .filter((line, i, arr) => !(line === '' && arr[i - 1] === ''))
    .join('\n')

  const mailtoHref = `mailto:${EXHIBITION.email}?subject=${encodeURIComponent(
    `My Viewing List — ${EXHIBITION.title}`,
  )}&body=${encodeURIComponent(mailBody)}`

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-[#ffffff] shadow-2xl transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">
          <h2 className="font-serif text-xl italic text-[#1a1816]">
            Viewing List {items.length > 0 && `(${items.length})`}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-black/5"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-[#1a1816]" strokeWidth={1.8} fill="none">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <p className="mt-10 text-center text-sm text-[#6b6459]">
              Nothing saved yet. Tap the heart on any piece to add it to your viewing list for your gallery visit.
            </p>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map((a) => (
                <li key={a.id} className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenArtwork(a)}
                    className="h-20 w-16 shrink-0 overflow-hidden bg-[#ffffff]"
                  >
                    <img
                      src={`/images/${a.image}`}
                      alt={a.title}
                      className="h-full w-full object-contain"
                    />
                  </button>
                  <div className="flex flex-1 flex-col justify-center">
                    <button type="button" onClick={() => onOpenArtwork(a)} className="text-left">
                      <p className="font-serif italic leading-snug text-[#1a1816]">{a.title}</p>
                      <p className="text-xs text-[#6b6459]">{a.year}</p>
                    </button>
                    <p className="mt-1 text-xs font-medium text-[#1a1816]">{a.priceLabel}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(a.id)}
                    aria-label={`Remove ${a.title}`}
                    className="self-start p-1 text-[#a39d90] hover:text-[#1a1816]"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-current" strokeWidth={1.8} fill="none">
                      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-black/10 px-6 py-5">
            {!hasUnavailable && (
              <div className="mb-4 flex items-center justify-between text-sm">
                <span className="text-[#6b6459]">Estimated total</span>
                <span className="font-serif text-lg text-[#1a1816]">
                  ${subtotal.toLocaleString('en-US')}
                </span>
              </div>
            )}
            <a
              href={mailtoHref}
              className="block w-full bg-[#1a1816] px-5 py-3 text-center text-sm text-white transition hover:bg-[#332f2a]"
            >
              Email My List to the Gallery
            </a>
            <button
              type="button"
              onClick={onClear}
              className="mt-3 w-full text-center text-xs text-[#6b6459] underline underline-offset-2 hover:text-[#1a1816]"
            >
              Clear list
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
