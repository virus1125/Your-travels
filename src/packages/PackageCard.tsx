import Link from 'next/link'
import { Clock, Star, Users, MapPin } from 'lucide-react'
import { formatPrice, packageCategories, type TravelPackage } from '@/src/data/packages'
import BookNowButton from './BookNowButton'
import SiteImage from '@/src/components/SiteImage'

const labelFor = (id: string) =>
  packageCategories.find((c) => c.id === id)?.label.replace(' Packages', '') ?? id

/**
 * Cream card echoing the Mostar sight-card language (#fdf1e1 paper on #0b1110 obsidian).
 */
export default function PackageCard({
  pkg,
  compact = false,
}: {
  pkg: TravelPackage
  compact?: boolean
}) {
  const discount = pkg.oldPrice
    ? Math.round(((pkg.oldPrice - pkg.price) / pkg.oldPrice) * 100)
    : 0

  const shownHighlights = compact ? 2 : 3

  return (
    <article className="group bg-[#fdf1e1] text-[#111411] border border-[#fdf1e1]/45 rounded-3xl overflow-hidden shadow-[0_18px_52px_rgba(2,47,64,0.18)] hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <Link href={`/packages/${pkg.slug}`} className="block">
        <div className="relative h-52 overflow-hidden">
          <SiteImage
            src={pkg.image}
            alt={pkg.title}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />

          <div className="absolute top-4 left-4 flex flex-col gap-2 items-start">
            {pkg.badge && (
              <span className="bg-[#111411] text-[#fdf1e1] text-[11px] font-bold px-3 py-1 rounded-full shadow">
                {pkg.badge}
              </span>
            )}
            {discount > 0 && (
              <span className="bg-[#fdf1e1]/95 backdrop-blur-sm text-[#111411] text-[11px] font-bold px-3 py-1 rounded-full shadow">
                {discount}% off
              </span>
            )}
          </div>

          <div className="absolute top-4 right-4 bg-[#fdf1e1] text-[#111411] text-xs font-bold px-3 py-1 rounded-full shadow">
            {formatPrice(pkg.price)}
            <span className="font-normal text-[#111411]/60"> /person</span>
          </div>

          <div className="absolute bottom-4 left-4">
            <span className="inline-flex items-center gap-1.5 bg-[#0b1110]/70 backdrop-blur-sm text-[#fdf1e1] text-[11px] px-3 py-1 rounded-full">
              <MapPin className="w-3 h-3 text-[#79b7dd]" />
              {pkg.destinationName}
            </span>
          </div>
        </div>

        <div className="px-6 pt-6">
          <div className="flex items-start justify-between gap-3 mb-2.5">
            <h3 className="font-display text-2xl font-medium text-[#111411] leading-[1.05]">
              {pkg.title}
            </h3>
            <span className="flex items-center gap-1 text-xs flex-shrink-0 mt-1">
              <Star className="w-3.5 h-3.5 fill-[#111411] text-[#111411]" />
              <span className="font-semibold text-[#111411]">{pkg.rating}</span>
              <span className="text-[#111411]/55">({pkg.reviews})</span>
            </span>
          </div>

          <p
            className={`text-sm text-[#111411]/75 leading-relaxed ${
              compact ? 'line-clamp-2' : ''
            }`}
          >
            {pkg.summary}
          </p>

          {/* Meta row */}
          <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 text-xs text-[#111411]/65 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {pkg.durationDays} Days / {pkg.durationNights} Nights
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" /> {pkg.groupSize}
            </span>
          </div>

          {/* Highlights */}
          <ul className="space-y-1.5 mt-4">
            {pkg.highlights.slice(0, shownHighlights).map((point) => (
              <li key={point} className="flex items-start gap-2 text-sm text-[#111411]/80">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#111411]/45 flex-shrink-0" />
                {point}
              </li>
            ))}
          </ul>

          {/* Category tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {pkg.categories.map((cat) => (
              <span
                key={cat}
                className="border border-[#111411]/15 text-[#111411]/75 text-[11px] font-medium px-2.5 py-1 rounded-full"
              >
                {labelFor(cat)}
              </span>
            ))}
          </div>
        </div>
      </Link>

      {/* Price strip + buttons */}
      <div className="px-6 pb-6 pt-5 mt-auto">
        <div className="flex items-end justify-between border-t border-[#111411]/10 pt-4 mb-4">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-[#111411]/55">Starting from</p>
            <p className="font-display text-2xl font-medium text-[#111411] leading-none mt-1">
              {formatPrice(pkg.price)}
              {pkg.oldPrice && (
                <span className="font-sans ml-2 text-xs font-normal text-[#111411]/45 line-through">
                  {formatPrice(pkg.oldPrice)}
                </span>
              )}
            </p>
          </div>
          <p className="text-xs text-[#111411]/55">{pkg.difficulty}</p>
        </div>

        <div className="flex gap-3">
          <Link
            href={`/packages/${pkg.slug}`}
            className="flex-1 text-center border border-[#111411] text-[#111411] text-sm font-semibold py-2.5 rounded-full hover:bg-[#111411] hover:text-[#fdf1e1] transition-colors"
          >
            View Itinerary
          </Link>
          <BookNowButton
            packageSlug={pkg.slug}
            className="flex-1 text-center bg-[#111411] text-[#fdf1e1] text-sm font-semibold py-2.5 rounded-full hover:bg-[#232a28] transition-colors cursor-pointer"
          />
        </div>
      </div>
    </article>
  )
}
