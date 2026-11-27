import { Plane, TrainFront, Bus, Lightbulb, UtensilsCrossed } from 'lucide-react'
import type { Destination } from '@/src/data/destinations'

export default function PlanYourVisit({ dest }: { dest: Destination }) {
  const routes = [
    { icon: Plane, label: 'By Air', text: dest.howToReach.byAir },
    { icon: TrainFront, label: 'By Rail', text: dest.howToReach.byRail },
    { icon: Bus, label: 'By Road', text: dest.howToReach.byRoad },
  ]

  return (
    <section className="py-24 bg-[#111917] border-t border-[#fdf1e1]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-3">Good to Know</p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#fdf1e1] tracking-tight">
            Planning Your Visit
          </h2>
          <div className="mt-5 w-12 h-px bg-[#fdf1e1]/30 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#0b1110]/70 border border-[#fdf1e1]/12 rounded-3xl p-6">
            <h3 className="font-display text-xl font-medium text-[#fdf1e1] mb-5">How to Reach</h3>
            <div className="space-y-5">
              {routes.map((row) => (
                <div key={row.label} className="flex gap-4">
                  <div className="w-9 h-9 rounded-full bg-[#fdf1e1] flex items-center justify-center flex-shrink-0">
                    <row.icon className="w-4 h-4 text-[#111411]" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#79b7dd] mb-1">
                      {row.label}
                    </p>
                    <p className="text-sm text-[#fdf1e1]/75 leading-relaxed">{row.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0b1110]/70 border border-[#fdf1e1]/12 rounded-3xl p-6">
            <h3 className="font-display text-xl font-medium text-[#fdf1e1] mb-5">When to Go</h3>
            <div className="space-y-4">
              {dest.seasons.map((season) => (
                <div key={season.season} className="border-l-2 border-[#79b7dd]/40 pl-4">
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <p className="text-sm font-bold text-[#fdf1e1]">{season.season}</p>
                    <p className="text-xs text-[#79b7dd]">{season.months}</p>
                  </div>
                  <p className="text-sm text-[#fdf1e1]/70 leading-relaxed mt-1">{season.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0b1110]/70 border border-[#fdf1e1]/12 rounded-3xl p-6">
            <h3 className="flex items-center gap-2 font-display text-xl font-medium text-[#fdf1e1] mb-5">
              <Lightbulb className="w-4 h-4 text-[#79b7dd]" />
              Travel Tips
            </h3>
            <ul className="space-y-3">
              {dest.travelTips.map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-3 text-sm text-[#fdf1e1]/75 leading-relaxed"
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#fdf1e1] flex-shrink-0" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#0b1110]/70 border border-[#fdf1e1]/12 rounded-3xl p-6">
            <h3 className="flex items-center gap-2 font-display text-xl font-medium text-[#fdf1e1] mb-5">
              <UtensilsCrossed className="w-4 h-4 text-[#79b7dd]" />
              What to Eat
            </h3>
            <div className="flex flex-wrap gap-2">
              {dest.localFood.map((food) => (
                <span
                  key={food}
                  className="border border-[#fdf1e1]/20 text-[#fdf1e1]/85 text-sm px-4 py-2 rounded-full hover:bg-[#fdf1e1] hover:text-[#111411] hover:border-[#fdf1e1] transition-colors cursor-default"
                >
                  {food}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
