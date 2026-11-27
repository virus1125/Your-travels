import Link from 'next/link'
import { Package, MapPin, MountainSnow, CalendarDays, Star } from 'lucide-react'
import { formatPrice } from '@/src/data/packages'
import SiteImage from '@/src/components/SiteImage'
import { fromPrice } from '@/src/lib/queries/packages'
import { popularDestinations } from '@/src/lib/queries/destinations'

export default async function FeaturedDestination() {
  const featured = (await popularDestinations(1))[0]
  if (!featured) return null

  const from = await fromPrice(featured.slug)

  return (
    <section className="py-24 bg-[#111917] border-y border-[#fdf1e1]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-3">In the Spotlight</p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#fdf1e1] tracking-tight">
            Destination of the Season
          </h2>
          <div className="mt-5 w-12 h-px bg-[#fdf1e1]/30 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="relative rounded-3xl overflow-hidden border border-[#fdf1e1]/15 shadow-[0_18px_52px_rgba(2,47,64,0.2)] h-80 lg:h-[440px]">
            <SiteImage
              src={featured.heroImage}
              alt={featured.name}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute top-5 left-5 bg-[#fdf1e1] text-[#111411] text-xs font-bold px-3.5 py-1.5 rounded-full shadow">
              {featured.region}
            </div>
            <div className="absolute bottom-5 left-5 right-5 bg-[#fdf1e1]/95 backdrop-blur-sm rounded-2xl px-5 py-4 flex items-center justify-between text-[#111411]">
              <div>
                <p className="text-xs text-[#111411]/60">Packages from</p>
                <p className="font-display text-2xl font-medium text-[#111411]">
                  {formatPrice(from)}
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-sm">
                <Star className="w-4 h-4 fill-[#111411] text-[#111411]" />
                <span className="font-bold text-[#111411]">{featured.rating}</span>
                <span className="text-[#111411]/60">({featured.reviews} reviews)</span>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-2">
              {featured.tagline}
            </p>
            <h3 className="font-display text-3xl sm:text-4xl font-medium text-[#fdf1e1] mb-4">
              {featured.name}
            </h3>
            <div className="w-10 h-px bg-[#fdf1e1]/30 mb-6" />

            <p className="text-[#fdf1e1]/75 leading-relaxed mb-6">{featured.overview}</p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              {[
                { icon: MapPin, label: 'Region', value: featured.region },
                { icon: Package, label: 'Packages', value: `${featured.tripCount} trips` },
                { icon: MountainSnow, label: 'Difficulty', value: featured.difficulty },
                { icon: CalendarDays, label: 'Best Time', value: featured.bestTime },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-[#0b1110]/70 rounded-2xl px-4 py-3 border border-[#fdf1e1]/12"
                >
                  <item.icon className="w-4 h-4 text-[#79b7dd] mb-1.5" />
                  <p className="text-[11px] uppercase tracking-widest text-[#fdf1e1]/45">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-[#fdf1e1] mt-0.5">{item.value}</p>
                </div>
              ))}
            </div>

            <ul className="space-y-2.5 mb-8">
              {featured.highlights.slice(0, 4).map((h) => (
                <li key={h} className="flex items-start gap-3 text-sm text-[#fdf1e1]/80">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#fdf1e1] text-[#111411] text-xs font-bold flex items-center justify-center flex-shrink-0">
                    ✓
                  </span>
                  {h}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <Link
                href={`/destination/${featured.slug}`}
                className="bg-[#fdf1e1] text-[#111411] text-sm font-semibold px-7 py-3 rounded-full hover:bg-white transition-colors"
              >
                Explore the Guide
              </Link>
              <Link
                href={`/packages?destination=${featured.slug}`}
                className="border border-[#fdf1e1]/35 text-[#fdf1e1] text-sm font-semibold px-7 py-3 rounded-full hover:bg-[#fdf1e1]/10 transition-colors"
              >
                See Packages
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
