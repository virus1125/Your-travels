import Link from 'next/link'
import { Clock, Users, MountainSnow, CalendarDays, MapPin } from 'lucide-react'
import { formatPrice, type TravelPackage } from '@/src/data/packages'

export default function Hero({ pkg }: { pkg: TravelPackage }) {
  const discount = pkg.oldPrice
    ? Math.round(((pkg.oldPrice - pkg.price) / pkg.oldPrice) * 100)
    : 0

  return (
    <section className="relative min-h-[380px] h-auto lg:h-[60vh] pt-20 pb-10 sm:pb-12 flex items-end overflow-hidden bg-[#0b1110]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${pkg.image}')` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0b1110] via-[#0b1110]/55 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <nav className="flex items-center gap-2 text-xs text-[#fdf1e1]/65 mb-4" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#fdf1e1] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/packages" className="hover:text-[#fdf1e1] transition-colors">
            Packages
          </Link>
          <span>/</span>
          <span className="text-[#fdf1e1]">{pkg.title}</span>
        </nav>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Link
              href={`/destination/${pkg.destinationSlug}`}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#79b7dd] hover:text-[#fdf1e1] transition-colors mb-2"
            >
              <MapPin className="w-3.5 h-3.5" />
              {pkg.destinationName}
            </Link>
            <h1 className="font-display text-4xl sm:text-6xl font-medium text-[#fdf1e1] leading-[0.98]">
              {pkg.title}
            </h1>
            <div className="flex flex-wrap gap-3 mt-4">
              {[
                {
                  icon: <Clock className="w-3.5 h-3.5" />,
                  text: `${pkg.durationDays} Days / ${pkg.durationNights} Nights`,
                },
                { icon: <Users className="w-3.5 h-3.5" />, text: pkg.groupSize },
                { icon: <MountainSnow className="w-3.5 h-3.5" />, text: pkg.difficulty },
                { icon: <CalendarDays className="w-3.5 h-3.5" />, text: pkg.bestTime },
              ].map((chip) => (
                <span
                  key={chip.text}
                  className="inline-flex items-center gap-1.5 bg-[#fdf1e1]/15 backdrop-blur-sm border border-[#fdf1e1]/15 text-[#fdf1e1] text-xs px-3.5 py-1.5 rounded-full"
                >
                  {chip.icon} {chip.text}
                </span>
              ))}
            </div>
          </div>

          <div className="text-left sm:text-right">
            <p className="text-[#fdf1e1]/70 text-xs uppercase tracking-widest">Starting from</p>
            <p className="font-display text-4xl font-medium text-[#fdf1e1]">
              {formatPrice(pkg.price)}
              {pkg.oldPrice && (
                <span className="font-sans ml-2 text-base font-normal text-[#fdf1e1]/45 line-through">
                  {formatPrice(pkg.oldPrice)}
                </span>
              )}
            </p>
            <p className="text-[#fdf1e1]/70 text-xs">
              per person{discount > 0 && ` · save ${discount}%`}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
