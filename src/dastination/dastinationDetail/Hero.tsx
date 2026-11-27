import Link from 'next/link'
import { MapPin, CalendarDays, MountainSnow, Star, Package } from 'lucide-react'
import type { Destination } from '@/src/data/destinations'
import { packagesForDestination } from '@/src/lib/queries/packages'

export default async function Hero({ dest }: { dest: Destination }) {
  const packageCount = (await packagesForDestination(dest.slug)).length

  return (
    <section className="relative min-h-[380px] h-auto lg:h-[60vh] pt-20 pb-10 sm:pb-12 flex items-end overflow-hidden bg-[#0b1110]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${dest.heroImage}')` }}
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
          <Link href="/destination" className="hover:text-[#fdf1e1] transition-colors">
            Destinations
          </Link>
          <span>/</span>
          <span className="text-[#fdf1e1]">{dest.name}</span>
        </nav>

        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-2">{dest.tagline}</p>
            <h1 className="font-display text-4xl sm:text-6xl font-medium text-[#fdf1e1] leading-[0.98]">
              {dest.name}
            </h1>
            <div className="flex flex-wrap gap-3 mt-4">
              {[
                { icon: <MapPin className="w-3.5 h-3.5" />, text: dest.region },
                { icon: <CalendarDays className="w-3.5 h-3.5" />, text: dest.bestTime },
                { icon: <MountainSnow className="w-3.5 h-3.5" />, text: dest.difficulty },
                {
                  icon: <Star className="w-3.5 h-3.5" />,
                  text: `${dest.rating} (${dest.reviews} reviews)`,
                },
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

          <a
            href="#packages"
            className="inline-flex items-center gap-2 bg-[#fdf1e1] text-[#111411] text-sm font-semibold px-6 py-3 rounded-full shadow hover:bg-white transition-colors"
          >
            <Package className="w-4 h-4" />
            See {packageCount} {packageCount === 1 ? 'Package' : 'Packages'}
          </a>
        </div>
      </div>
    </section>
  )
}
