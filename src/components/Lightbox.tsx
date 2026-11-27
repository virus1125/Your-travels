'use client'

import { useState } from 'react'
import type { GalleryImage } from '@/src/data/destinations'

/** Full-screen image viewer shared by the destination and package detail pages. */
export default function Lightbox({
  images,
  startIndex,
  onClose,
}: {
  images: GalleryImage[]
  startIndex: number
  onClose: () => void
}) {
  const [current, setCurrent] = useState(startIndex)

  return (
    <div
      className="fixed inset-0 z-[70] bg-[#0b1110]/95 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-[#fdf1e1]/75 hover:text-[#fdf1e1] text-sm flex items-center gap-1 cursor-pointer"
          aria-label="Close"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          Close
        </button>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[current].url}
          alt={images[current].caption}
          className="w-full max-h-[75vh] object-contain rounded-3xl"
        />
        <p className="text-center text-sm text-[#fdf1e1]/80 mt-3">{images[current].caption}</p>

        <button
          onClick={() => setCurrent((c) => (c === 0 ? images.length - 1 : c - 1))}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#fdf1e1]/90 text-[#111411] flex items-center justify-center hover:bg-white transition-colors shadow-lg cursor-pointer"
          aria-label="Previous"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={() => setCurrent((c) => (c === images.length - 1 ? 0 : c + 1))}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#fdf1e1]/90 text-[#111411] flex items-center justify-center hover:bg-white transition-colors shadow-lg cursor-pointer"
          aria-label="Next"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <div className="flex justify-center gap-2 mt-4">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${
                i === current ? 'bg-[#fdf1e1]' : 'bg-[#fdf1e1]/30'
              }`}
              aria-label={`Go to image ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
