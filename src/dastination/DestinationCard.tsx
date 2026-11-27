import Link from 'next/link'
import { Package, Star, MountainSnow, CalendarDays } from 'lucide-react'
import type { Destination } from '@/src/data/destinations'
import { formatPrice } from '@/src/data/packages'
import SiteImage from '@/src/components/SiteImage'

/**
 * Cream card echoing the Mostar sight-card aesthetic with Ogg Medium titles.
 */
export default function DestinationCard({ dest, from }: { dest: Destination; from: number }) {
  return (
    <article className="group h-full bg-[#fdf1e1] text-[#111411] border border-[#fdf1e1]/45 rounded-3xl overflow-hidden shadow-[0_18px_52px_rgba(2,47,64,0.18)] hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <Link href={`/destination/${dest.slug}`} className="block">
        <div className="relative h-52 overflow-hidden">
          <SiteImage
            src={dest.image}
            alt={dest.name}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />

          <div className="absolute top-4 left-4 flex flex-col gap-2 items-start">
            {dest.badge && (
              <span className="bg-[#111411] text-[#fdf1e1] text-[11px] font-bold px-3 py-1 rounded-full shadow">
                {dest.badge}
              </span>
            )}
            {dest.trending && (
              <span className="bg-[#fdf1e1]/95 backdrop-blur-sm text-[#111411] text-[11px] font-semibold px-3 py-1 rounded-full shadow">
                Trending
              </span>
            )}
          </div>

          {from > 0 && (
            <div className="absolute top-4 right-4 bg-[#fdf1e1] text-[#111411] text-xs font-bold px-3 py-1 rounded-full shadow">
              <span className="font-normal text-[#111411]/60">from </span>
              {formatPrice(from)}
            </div>
          )}

          <div className="absolute bottom-4 left-4">
            <span className="bg-[#0b1110]/70 backdrop-blur-sm text-[#fdf1e1] text-[11px] px-3 py-1 rounded-full">
              {dest.region}
            </span>
          </div>
        </div>

        <div className="px-6 pt-6">
          <div className="flex items-start justify-between gap-3 mb-1">
            <h3 className="font-display text-2xl font-medium text-[#111411] leading-[1.05]">
              {dest.name}
            </h3>
            <span className="flex items-center gap-1 text-xs text-[#111411]/65 flex-shrink-0 mt-1">
              <Star className="w-3.5 h-3.5 fill-[#111411] text-[#111411]" />
              <span className="font-semibold text-[#111411]">{dest.rating}</span>
              <span className="text-[#111411]/55">({dest.reviews})</span>
            </span>
          </div>

          <p className="text-[11px] uppercase tracking-widest text-[#111411]/55 mb-3">
            {dest.tagline}
          </p>
          <p className="text-sm text-[#111411]/75 leading-relaxed line-clamp-3">{dest.blurb}</p>

          <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 text-xs text-[#111411]/65 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <Package className="w-3.5 h-3.5" /> {dest.tripCount} packages
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MountainSnow className="w-3.5 h-3.5" /> {dest.difficulty}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="w-3.5 h-3.5" /> {dest.bestTime}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            {dest.experiences.map((exp) => (
              <span
                key={exp}
                className="border border-[#111411]/15 text-[#111411]/75 text-[11px] font-medium px-2.5 py-1 rounded-full"
              >
                {exp}
              </span>
            ))}
          </div>
        </div>
      </Link>

      <div className="px-6 pb-6 pt-5 mt-auto flex gap-3">
        <Link
          href={`/destination/${dest.slug}`}
          className="flex-1 text-center border border-[#111411] text-[#111411] text-sm font-semibold py-2.5 rounded-full hover:bg-[#111411] hover:text-[#fdf1e1] transition-colors"
        >
          View Details
        </Link>
        <Link
          href={`/packages?destination=${dest.slug}`}
          className="flex-1 text-center bg-[#111411] text-[#fdf1e1] text-sm font-semibold py-2.5 rounded-full hover:bg-[#232a28] transition-colors"
        >
          {dest.tripCount} Packages
        </Link>
      </div>
    </article>
  )
}
