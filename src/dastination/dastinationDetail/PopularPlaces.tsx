import { Clock } from 'lucide-react'
import type { Destination } from '@/src/data/destinations'
import SiteImage from '@/src/components/SiteImage'

export default function PopularPlaces({ dest }: { dest: Destination }) {
  return (
    <section className="py-24 bg-[#111917] border-y border-[#fdf1e1]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-3">Must-See</p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#fdf1e1] tracking-tight">
            Popular Places in {dest.name}
          </h2>
          <div className="mt-5 w-12 h-px bg-[#fdf1e1]/30 mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {dest.attractions.map((place) => (
            <article
              key={place.name}
              className="group bg-[#fdf1e1] text-[#111411] border border-[#fdf1e1]/45 rounded-3xl overflow-hidden shadow-[0_18px_52px_rgba(2,47,64,0.16)]"
            >
              <div className="relative h-48 overflow-hidden">
                <SiteImage
                  src={place.image}
                  alt={place.name}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-[#111411] text-[#fdf1e1] text-[11px] font-bold px-3 py-1 rounded-full shadow">
                  {place.category}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-3 mb-2.5">
                  <h3 className="font-display text-xl font-medium text-[#111411] leading-snug">
                    {place.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#111411]/60 flex-shrink-0 mt-1">
                    <Clock className="w-3 h-3" /> {place.timeNeeded}
                  </span>
                </div>
                <p className="text-sm text-[#111411]/75 leading-relaxed">{place.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
