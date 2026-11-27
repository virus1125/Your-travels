import type { Destination } from '@/src/data/destinations'
import Gallery from '@/src/components/Gallery'

export default function GallerySection({ dest }: { dest: Destination }) {
  if (dest.gallery.length === 0) return null

  return (
    <section className="py-20 bg-[#111917] border-y border-[#fdf1e1]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-3">Visual Journey</p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#fdf1e1]">
            Scenery &amp; Moments
          </h2>
          <div className="mt-5 w-12 h-px bg-[#fdf1e1]/30 mx-auto" />
        </div>

        <Gallery images={dest.gallery} />
      </div>
    </section>
  )
}
