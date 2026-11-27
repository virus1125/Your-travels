import type { TravelPackage } from '@/src/data/packages'

export default function Activities({ pkg }: { pkg: TravelPackage }) {
  return (
    <section>
      <h2 className="font-display text-3xl font-medium text-[#fdf1e1] mb-4">Activities</h2>
      <div className="w-10 h-px bg-[#fdf1e1]/30 mb-6" />
      <div className="flex flex-wrap gap-3">
        {pkg.activities.map((act) => (
          <span
            key={act}
            className="border border-[#fdf1e1]/20 text-[#fdf1e1]/85 text-sm px-4 py-2 rounded-full hover:bg-[#fdf1e1] hover:text-[#111411] hover:border-[#fdf1e1] transition-colors cursor-default"
          >
            {act}
          </span>
        ))}
      </div>
    </section>
  )
}
