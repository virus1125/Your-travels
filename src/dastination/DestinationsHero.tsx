import Link from 'next/link'
import { MapPin, Compass, Star, Users } from 'lucide-react'
import { listDestinations } from '@/src/lib/queries/destinations'
import { listPackages } from '@/src/lib/queries/packages'

export default async function DestinationsHero() {
  const [destinations, packages] = await Promise.all([listDestinations(), listPackages()])

  const stats = [
    { icon: MapPin, value: `${destinations.length}`, label: 'Destinations' },
    { icon: Compass, value: `${packages.length}`, label: 'Curated Trips' },
    { icon: Users, value: '12,000+', label: 'Travellers Hosted' },
    { icon: Star, value: '4.8/5', label: 'Average Rating' },
  ]

  return (
    <section className="relative min-h-[460px] h-auto lg:h-[62vh] pt-20 pb-10 sm:pb-12 flex items-end overflow-hidden bg-[#0b1110]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero.jpg')" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0b1110] via-[#0b1110]/55 to-[#0b1110]/30"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <nav className="flex items-center gap-2 text-xs text-[#fdf1e1]/65 mb-4" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#fdf1e1] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#fdf1e1]">Destinations</span>
        </nav>

        <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-2">
          Where We Travel
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-medium text-[#fdf1e1] max-w-3xl leading-[0.98] tracking-tight">
          Every Destination We Run, In One Place
        </h1>
        <p className="mt-4 text-[#fdf1e1]/80 text-sm sm:text-base max-w-2xl leading-relaxed">
          From the 5,000-metre passes of Ladakh to the coral shelves of the Andamans — eight
          destinations, each with a full itinerary, real costs and the honest version of what the
          days actually look like.
        </p>

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#fdf1e1]/12 backdrop-blur-sm rounded-3xl px-4 py-3.5 border border-[#fdf1e1]/20"
            >
              <stat.icon className="w-4 h-4 text-[#79b7dd] mb-1.5" />
              <p className="font-display text-2xl font-medium text-[#fdf1e1] leading-none">
                {stat.value}
              </p>
              <p className="text-[11px] text-[#fdf1e1]/70 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
