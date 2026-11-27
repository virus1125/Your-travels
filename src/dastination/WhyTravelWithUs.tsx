import { ShieldCheck, Map, HeartHandshake, Wallet } from 'lucide-react'

const reasons = [
  {
    icon: Map,
    title: 'Routes We Have Walked',
    body: 'Every itinerary on this page was run by our own team first. The altitude curve, the drive times and the rest days are set from experience, not from a brochure.',
  },
  {
    icon: ShieldCheck,
    title: 'Permits & Safety Handled',
    body: 'Inner-line permits, forest entries and park bookings are arranged before you arrive. Oxygen support and first-aid kits travel on every high-altitude departure.',
  },
  {
    icon: Wallet,
    title: 'Honest, Fixed Pricing',
    body: 'The price you see is the price you pay. Inclusions and exclusions are listed in full on every destination page — no surprise line items at checkout.',
  },
  {
    icon: HeartHandshake,
    title: 'Small Groups, Real Guides',
    body: 'Departures cap out early so a guide is never spread across forty people. Most of ours are from the valleys they take you through.',
  },
]

export default function WhyTravelWithUs() {
  return (
    <section className="py-24 bg-[#111917] border-y border-[#fdf1e1]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-3">
            Why Your Travels
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#fdf1e1] tracking-tight">
            What You Get on Every Trip
          </h2>
          <div className="mt-5 w-12 h-px bg-[#fdf1e1]/30 mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="bg-[#fdf1e1] text-[#111411] border border-[#fdf1e1]/45 rounded-3xl p-6 shadow-[0_18px_52px_rgba(2,47,64,0.16)]"
            >
              <div className="w-11 h-11 rounded-full bg-[#111411] flex items-center justify-center mb-5">
                <reason.icon className="w-5 h-5 text-[#fdf1e1]" />
              </div>
              <h3 className="font-display text-xl font-medium text-[#111411] mb-2">
                {reason.title}
              </h3>
              <p className="text-sm text-[#111411]/75 leading-relaxed">{reason.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
