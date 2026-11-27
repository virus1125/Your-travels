import Link from 'next/link'
import { formatPrice } from '@/src/data/packages'
import { fromPriceMap } from '@/src/lib/queries/packages'
import { listDestinations } from '@/src/lib/queries/destinations'
import SiteImage from '@/src/components/SiteImage'

export default async function DestinationComparison() {
  const [destinations, prices] = await Promise.all([listDestinations(), fromPriceMap()])

  return (
    <section className="py-14 sm:py-24 bg-[#0b1110]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-3">At a Glance</p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#fdf1e1] tracking-tight">
            Compare Every Destination
          </h2>
          <div className="mt-4 sm:mt-5 w-12 h-px bg-[#fdf1e1]/30 mx-auto" />
          <p className="mt-5 text-sm text-[#fdf1e1]/65 max-w-xl mx-auto leading-relaxed">
            Season, difficulty and starting cost side by side — the fastest way to narrow eight
            options down to two.
          </p>
        </div>

        {/* Mobile portrait summary cards */}
        <div className="md:hidden grid grid-cols-1 gap-3">
          {destinations.map((dest) => (
            <Link
              key={dest.slug}
              href={`/destination/${dest.slug}`}
              className="flex items-center justify-between gap-3 bg-[#111917] border border-[#fdf1e1]/15 rounded-3xl p-4 hover:border-[#fdf1e1]/45 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <SiteImage
                  src={dest.image}
                  alt=""
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-2xl object-cover flex-shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-display text-lg font-medium text-[#fdf1e1] truncate">
                    {dest.name}
                  </p>
                  <p className="text-xs text-[#fdf1e1]/60 truncate">
                    {dest.region} · {dest.bestTime}
                  </p>
                  <p className="text-[11px] text-[#79b7dd] mt-0.5">
                    {dest.difficulty} · {dest.tripCount} trips
                  </p>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-[10px] uppercase tracking-widest text-[#fdf1e1]/45">From</p>
                <p className="font-display text-lg font-medium text-[#fdf1e1]">
                  {formatPrice(prices[dest.slug] ?? 0)}
                </p>
                <span className="text-xs font-semibold text-[#79b7dd]">View →</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Desktop comparison table */}
        <div className="hidden md:block overflow-x-auto border border-[#fdf1e1]/15 rounded-3xl bg-[#111917]">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="bg-[#0b1110]/70 border-b border-[#fdf1e1]/10">
                {['Destination', 'Region', 'Packages', 'Best Season', 'Difficulty', 'From', ''].map(
                  (heading) => (
                    <th
                      key={heading}
                      className="px-5 py-4 text-[11px] uppercase tracking-widest text-[#79b7dd] font-semibold whitespace-nowrap"
                    >
                      {heading}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {destinations.map((dest) => (
                <tr
                  key={dest.slug}
                  className="border-b border-[#fdf1e1]/10 last:border-0 hover:bg-[#fdf1e1]/5 transition-colors"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <SiteImage
                        src={dest.image}
                        alt=""
                        width={40}
                        height={40}
                        className="w-10 h-10 rounded-xl object-cover flex-shrink-0"
                      />
                      <div>
                        <p className="font-display text-base font-medium text-[#fdf1e1] whitespace-nowrap">
                          {dest.name}
                        </p>
                        <p className="text-[11px] text-[#fdf1e1]/50">{dest.tagline}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm text-[#fdf1e1]/75 whitespace-nowrap">
                    {dest.region}
                  </td>
                  <td className="px-5 py-4 text-sm text-[#fdf1e1]/75 whitespace-nowrap">
                    {dest.tripCount} trips
                  </td>
                  <td className="px-5 py-4 text-sm text-[#fdf1e1]/75 whitespace-nowrap">
                    {dest.bestTime}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span className="border border-[#fdf1e1]/20 text-[#fdf1e1]/80 text-[11px] px-2.5 py-1 rounded-full">
                      {dest.difficulty}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-sm font-bold text-[#fdf1e1] whitespace-nowrap">
                    {formatPrice(prices[dest.slug] ?? 0)}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <Link
                      href={`/destination/${dest.slug}`}
                      className="text-sm font-semibold text-[#fdf1e1] hover:text-[#79b7dd] transition-colors"
                    >
                      View →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
