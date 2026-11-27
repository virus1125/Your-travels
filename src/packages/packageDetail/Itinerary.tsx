import type { TravelPackage } from '@/src/data/packages'

export default function Itinerary({ pkg }: { pkg: TravelPackage }) {
  return (
    <section>
      <h2 className="font-display text-3xl font-medium text-[#fdf1e1] mb-4">Day-by-Day Itinerary</h2>
      <div className="w-10 h-px bg-[#fdf1e1]/30 mb-6" />
      <div className="space-y-4">
        {pkg.itinerary.map((day) => (
          <div key={day.day} className="flex gap-4">
            <div className="flex flex-col items-center flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-[#fdf1e1] text-[#111411] font-display text-base font-medium flex items-center justify-center">
                {day.day}
              </div>
              {day.day < pkg.itinerary.length && (
                <div className="w-px flex-1 bg-[#fdf1e1]/20 mt-2" />
              )}
            </div>
            <div className="pb-6 flex-1">
              <p className="text-xs uppercase tracking-[0.18em] text-[#79b7dd] mb-1">
                Day {day.day}
              </p>
              <h3 className="font-display text-xl font-medium text-[#fdf1e1] mb-2">{day.title}</h3>
              <p className="text-sm text-[#fdf1e1]/70 leading-relaxed">{day.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
