import type { TravelPackage } from '@/src/data/packages'

export default function Highlights({ pkg }: { pkg: TravelPackage }) {
  return (
    <section>
      <h2 className="font-display text-3xl font-medium text-[#fdf1e1] mb-4">Trip Highlights</h2>
      <div className="w-10 h-px bg-[#fdf1e1]/30 mb-6" />
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {pkg.highlights.map((h, i) => (
          <li
            key={i}
            className="flex items-start gap-3 bg-[#111917] border border-[#fdf1e1]/12 rounded-2xl px-4 py-3.5"
          >
            <span className="mt-0.5 w-5 h-5 rounded-full bg-[#fdf1e1] text-[#111411] text-xs font-bold flex items-center justify-center flex-shrink-0">
              ✓
            </span>
            <span className="text-sm text-[#fdf1e1]/85">{h}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
