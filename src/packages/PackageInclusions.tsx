import { BedDouble, Bus, UtensilsCrossed, UserCheck, FileCheck, LifeBuoy } from 'lucide-react'

const inclusions = [
  {
    icon: BedDouble,
    title: 'Vetted Stays',
    body: 'Hotels, camps and homestays we have slept in ourselves — chosen for location and warmth, not star ratings.',
  },
  {
    icon: Bus,
    title: 'All Ground Transport',
    body: 'Airport pickups, inter-city legs and sightseeing runs in vehicles sized to the group. No shared cabs unless you asked for one.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Daily Meals',
    body: 'Breakfast and dinner on every trip, all meals on remote routes where there is nowhere else to eat.',
  },
  {
    icon: UserCheck,
    title: 'Local Trip Leader',
    body: 'One guide per departure who lives in the region, speaks the language and knows which road washed out last week.',
  },
  {
    icon: FileCheck,
    title: 'Permits & Entry Fees',
    body: 'Inner-line permits, national-park entries, monument tickets and safari bookings — all arranged before you travel.',
  },
  {
    icon: LifeBuoy,
    title: '24×7 On-Trip Support',
    body: 'A number that a human answers, plus oxygen cylinders and first-aid kits on every high-altitude departure.',
  },
]

export default function PackageInclusions() {
  return (
    <section className="py-24 bg-[#111917] border-y border-[#fdf1e1]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-3">
            Standard on Every Trip
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#fdf1e1] tracking-tight">
            What Every Package Includes
          </h2>
          <div className="mt-5 w-12 h-px bg-[#fdf1e1]/30 mx-auto" />
          <p className="mt-5 text-sm text-[#fdf1e1]/65 max-w-xl mx-auto leading-relaxed">
            Regardless of which theme or budget you pick, these six things are never an add-on.
            Anything excluded is listed in full on the destination page.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {inclusions.map((item) => (
            <div
              key={item.title}
              className="bg-[#fdf1e1] text-[#111411] border border-[#fdf1e1]/45 rounded-3xl p-6 shadow-[0_18px_52px_rgba(2,47,64,0.16)]"
            >
              <div className="w-11 h-11 rounded-full bg-[#111411] flex items-center justify-center mb-5">
                <item.icon className="w-5 h-5 text-[#fdf1e1]" />
              </div>
              <h3 className="font-display text-xl font-medium text-[#111411] mb-2">{item.title}</h3>
              <p className="text-sm text-[#111411]/75 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
