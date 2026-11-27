import type { TravelPackage } from '@/src/data/packages'

export default function Overview({ pkg }: { pkg: TravelPackage }) {
  return (
    <section>
      <h2 className="font-display text-3xl font-medium text-[#fdf1e1] mb-4">Overview</h2>
      <div className="w-10 h-px bg-[#fdf1e1]/30 mb-6" />
      <p className="text-[#fdf1e1]/75 leading-relaxed text-base">{pkg.overview}</p>
    </section>
  )
}
