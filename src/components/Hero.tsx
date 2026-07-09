import { useState } from 'react'
import { EXHIBITION } from '../data/artworks'

export function Hero() {
  const [expanded, setExpanded] = useState(false)
  const paragraphs = EXHIBITION.statement.trim().split('\n\n')

  return (
    <section className="bg-[#ffffff]">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-6 sm:px-8 sm:pb-14">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#8a8378]">
          {EXHIBITION.dates}
        </p>
        <h1 className="mt-3 max-w-2xl font-serif text-3xl italic leading-[1.15] text-[#1a1816] sm:text-4xl">
          {EXHIBITION.title}
        </h1>
        <div className="mt-5 max-w-xl text-[14px] leading-relaxed text-[#403c36]">
          <p>{paragraphs[0]}</p>
          {expanded && (
            <div className="mt-4 flex flex-col gap-4">
              {paragraphs.slice(1).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <p className="pt-2 text-[13px] text-[#8a8378]">{EXHIBITION.bio}</p>
            </div>
          )}
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-4 text-[13px] text-[#1a1816] underline underline-offset-4 hover:text-[#8a8378]"
          >
            {expanded ? 'Read less' : 'Read more'}
          </button>
        </div>
      </div>
    </section>
  )
}
