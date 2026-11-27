'use client'

import { useState } from 'react'
import Lightbox from './Lightbox'
import type { GalleryImage } from '@/src/data/destinations'
import SiteImage from '@/src/components/SiteImage'

export default function Gallery({ images }: { images: GalleryImage[] }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  if (images.length === 0) return null

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 auto-rows-[160px] sm:auto-rows-[190px] lg:auto-rows-[210px]">
        {images.map((image, i) => (
          <button
            key={`${image.url}-${i}`}
            onClick={() => setLightboxIndex(i)}
            className={`group relative overflow-hidden rounded-3xl border border-[#fdf1e1]/15 text-left ${
              i === 0 ? 'sm:col-span-2 sm:row-span-2' : ''
            }`}
            aria-label={`View photo: ${image.caption}`}
          >
            <SiteImage
              src={image.url}
              alt={image.caption}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-[#0b1110]/0 group-hover:bg-[#0b1110]/55 transition-colors duration-300" />
            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <p className="text-xs text-[#fdf1e1] font-medium">{image.caption}</p>
            </div>
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="bg-[#fdf1e1] text-[#111411] text-xs font-semibold px-3.5 py-1.5 rounded-full shadow">
                View
              </span>
            </div>
          </button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          startIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  )
}
