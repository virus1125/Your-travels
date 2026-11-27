'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'

function pageNumbers(current: number, total: number): (number | 'gap')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)

  const pages = new Set<number>([1, total, current, current - 1, current + 1])
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b)

  const out: (number | 'gap')[] = []
  let previous = 0
  for (const page of sorted) {
    if (previous && page - previous > 1) out.push('gap')
    out.push(page)
    previous = page
  }
  return out
}

export default function Pagination({
  page,
  totalPages,
  onChange,
  className = '',
}: {
  page: number
  totalPages: number
  onChange: (page: number) => void
  className?: string
}) {
  if (totalPages <= 1) return null

  const go = (next: number) => {
    onChange(Math.min(Math.max(next, 1), totalPages))
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const buttonClass =
    'inline-flex items-center justify-center min-w-9 h-9 px-2.5 rounded-full text-xs font-semibold transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer'

  return (
    <nav aria-label="Pagination" className={`flex items-center justify-center gap-1.5 ${className}`}>
      <button
        type="button"
        onClick={() => go(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
        className={`${buttonClass} border border-[#fdf1e1]/20 text-[#fdf1e1]/75 hover:border-[#fdf1e1] hover:text-[#fdf1e1]`}
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {pageNumbers(page, totalPages).map((entry, i) =>
        entry === 'gap' ? (
          <span key={`gap-${i}`} className="px-1 text-xs text-[#fdf1e1]/35" aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={entry}
            type="button"
            onClick={() => go(entry)}
            aria-current={entry === page ? 'page' : undefined}
            className={`${buttonClass} ${
              entry === page
                ? 'bg-[#fdf1e1] text-[#111411]'
                : 'border border-[#fdf1e1]/20 text-[#fdf1e1]/75 hover:border-[#fdf1e1] hover:text-[#fdf1e1]'
            }`}
          >
            {entry}
          </button>
        )
      )}

      <button
        type="button"
        onClick={() => go(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
        className={`${buttonClass} border border-[#fdf1e1]/20 text-[#fdf1e1]/75 hover:border-[#fdf1e1] hover:text-[#fdf1e1]`}
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </nav>
  )
}
