import { EXHIBITION } from '../data/artworks'

export function Footer() {
  return (
    <footer className="bg-[#ffffff]">
      <div className="mx-auto flex max-w-7xl flex-col gap-1.5 px-5 py-12 text-center sm:px-8">
        <p className="text-[13px] uppercase tracking-[0.2em] text-[#1a1816]">{EXHIBITION.gallery}</p>
        <p className="text-[13px] text-[#8a8378]">{EXHIBITION.address}</p>
        <p className="text-[13px] text-[#8a8378]">
          {EXHIBITION.phone} ·{' '}
          <a href={`mailto:${EXHIBITION.email}`} className="underline underline-offset-4">
            {EXHIBITION.email}
          </a>
        </p>
        <p className="mt-3 text-[11px] text-[#a39d90]">
          Prices and availability subject to change. Contact the gallery to confirm before your visit.
        </p>
      </div>
    </footer>
  )
}
