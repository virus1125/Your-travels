import type { Destination } from '@/src/data/destinations'
import { packagesForDestination } from '@/src/lib/queries/packages'

export default async function QuickFacts({ dest }: { dest: Destination }) {
  const packageCount = (await packagesForDestination(dest.slug)).length

  const facts = [
    { label: 'Region', value: dest.region },
    { label: 'Best Season', value: dest.bestTime },
    { label: 'Difficulty', value: dest.difficulty },
    { label: 'Trips We Run', value: `${packageCount} packages` },
    { label: 'Traveller Rating', value: `${dest.rating} / 5` },
  ]

  return (
    <aside>
      <div className="sticky top-24 space-y-6">
        <div className="bg-[#fdf1e1] text-[#111411] border border-[#fdf1e1]/45 rounded-3xl p-6 shadow-[0_18px_52px_rgba(2,47,64,0.18)]">
          <h3 className="text-xs font-semibold text-[#111411]/55 uppercase tracking-[0.18em] mb-5">
            Quick Facts
          </h3>
          <dl className="space-y-4">
            {facts.map((row) => (
              <div key={row.label} className="flex items-start justify-between gap-4">
                <dt className="text-xs uppercase tracking-widest text-[#111411]/55">{row.label}</dt>
                <dd className="text-sm font-semibold text-[#111411] text-right">{row.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-[#111411]/12">
            {dest.experiences.map((exp) => (
              <span
                key={exp}
                className="border border-[#111411]/20 text-[#111411]/80 text-[11px] font-medium px-2.5 py-1 rounded-full"
              >
                {exp}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-[#111917] border border-[#fdf1e1]/15 rounded-3xl p-6 text-[#fdf1e1]">
          <h3 className="font-display text-xl font-medium mb-2">Planning a trip here?</h3>
          <p className="text-xs text-[#fdf1e1]/65 leading-relaxed mb-4">
            Our team has run this route dozens of times. Tell us your dates and we will build it
            around you.
          </p>
          <a
            href="#contact"
            className="block text-center bg-[#fdf1e1] text-[#111411] text-sm font-semibold py-2.5 rounded-full hover:bg-white transition-colors"
          >
            Plan My Trip
          </a>
        </div>
      </div>
    </aside>
  )
}
