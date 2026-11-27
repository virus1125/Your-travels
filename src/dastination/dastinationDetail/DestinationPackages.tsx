import Link from 'next/link'
import type { Destination } from '@/src/data/destinations'
import { packagesForDestination } from '@/src/lib/queries/packages'
import PackageCard from '@/src/packages/PackageCard'

export default async function DestinationPackages({ dest }: { dest: Destination }) {
  const packages = await packagesForDestination(dest.slug)

  return (
    <section id="packages" className="py-24 bg-[#0b1110] scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-3">Book This Place</p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#fdf1e1] tracking-tight">
            Our {dest.name} Packages
          </h2>
          <div className="mt-5 w-12 h-px bg-[#fdf1e1]/30 mx-auto" />
          <p className="mt-5 text-sm text-[#fdf1e1]/65 max-w-xl mx-auto leading-relaxed">
            {packages.length} trips run to {dest.name}, each with its own pace, budget and
            itinerary. Open one for the full day-by-day breakdown and what is included.
          </p>
        </div>

        {packages.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {packages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                href={`/packages?destination=${dest.slug}`}
                className="inline-flex items-center gap-2 border border-[#fdf1e1]/40 text-[#fdf1e1] text-sm font-semibold px-8 py-3 rounded-full hover:bg-[#fdf1e1] hover:text-[#111411] transition-colors"
              >
                Compare all {dest.name} packages
              </Link>
            </div>
          </>
        ) : (
          <div className="text-center py-16 border border-dashed border-[#fdf1e1]/20 rounded-3xl">
            <p className="text-sm text-[#fdf1e1]/65 mb-6">
              We do not have a fixed departure here yet — but we will build one for you.
            </p>
            <a
              href="#contact"
              className="bg-[#fdf1e1] text-[#111411] text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-white transition-colors"
            >
              Request a custom trip
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
