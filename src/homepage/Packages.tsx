import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PackageCard from '@/src/packages/PackageCard'
import { homepagePackages, listPackages } from '@/src/lib/queries/packages'

export default async function Packages() {
  const [featured, all] = await Promise.all([homepagePackages(6), listPackages()])

  return (
    <section id="packages" className="py-14 sm:py-24 bg-[#0b1110]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-2.5 sm:mb-3">
            What We Offer
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#fdf1e1] tracking-tight">
            Our Popular Packages
          </h2>
          <div className="mt-4 sm:mt-5 w-12 h-px bg-[#fdf1e1]/30 mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featured.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} compact />
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 bg-[#fdf1e1] text-[#111411] text-sm font-semibold px-8 py-3.5 rounded-full shadow-[0_16px_34px_rgba(0,0,0,0.22)] hover:bg-white transition-colors"
          >
            View All {all.length} Packages
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
