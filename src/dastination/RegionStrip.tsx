import { regions, type Destination } from '@/src/data/destinations'
import { listDestinations } from '@/src/lib/queries/destinations'
import SiteImage from '@/src/components/SiteImage'

function regionImage(list: Destination[], region: string): string {
  return list.find((d) => d.region === region)?.image ?? '/images/hero.jpg'
}

export default async function RegionStrip() {
  const destinations = await listDestinations()
  const countByRegion = (region: string) => destinations.filter((d) => d.region === region).length

  const realRegions = regions.filter((r) => r !== 'All')

  return (
    <section className="py-20 bg-[#111917] border-y border-[#fdf1e1]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-3">By Geography</p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#fdf1e1] tracking-tight">
            Explore by Region
          </h2>
          <div className="mt-5 w-12 h-px bg-[#fdf1e1]/30 mx-auto" />
          <p className="mt-5 text-sm text-[#fdf1e1]/65 max-w-xl mx-auto leading-relaxed">
            Six regions, each with its own season, altitude curve and permit rules. Pick the one
            that fits the time of year you can actually travel.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {realRegions.map((region) => (
            <a
              key={region}
              href="#explore"
              className="group relative h-40 rounded-3xl overflow-hidden border border-[#fdf1e1]/15 shadow-sm hover:border-[#fdf1e1]/45 transition-all"
            >
              <SiteImage
                src={regionImage(destinations, region)}
                alt={region}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1110]/90 to-[#0b1110]/20 group-hover:from-[#0b1110]/95 transition-colors" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="font-display text-lg font-medium text-[#fdf1e1] leading-tight">
                  {region}
                </p>
                <p className="text-[11px] text-[#79b7dd] mt-0.5">
                  {countByRegion(region)}{' '}
                  {countByRegion(region) === 1 ? 'destination' : 'destinations'}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
