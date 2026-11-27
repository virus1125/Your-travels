import { HandCoins, Mountain, ShieldCheck, Users } from 'lucide-react'

const values = [
  {
    icon: Mountain,
    title: 'Acclimatisation is not padding',
    text: 'Every high-altitude itinerary we run builds in the days the body actually needs. It makes our Ladakh trips longer than most and we are not sorry about it.',
  },
  {
    icon: HandCoins,
    title: 'The price you see is the price',
    text: 'Inclusions and exclusions are listed in full on every package page. No mandatory tips, no surprise permit fees collected at a checkpost, no upsell halfway up a mountain.',
  },
  {
    icon: Users,
    title: 'Small groups, familiar faces',
    text: 'Most departures run between six and twelve travellers, with drivers and guides we have worked with for years. They know the roads in bad weather, which is when it matters.',
  },
  {
    icon: ShieldCheck,
    title: 'We say no when it is right to',
    text: 'If the pass is shut, the river is too high or a plan does not suit the people asking for it, we say so before you book rather than after you have paid.',
  },
]

export default function WhatWeBelieve() {
  return (
    <section className="py-20 sm:py-24 bg-[#111917] border-y border-[#fdf1e1]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-3">What We Believe</p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#fdf1e1] leading-[1.02] tracking-tight">
            Four things we will not trade away for a cheaper trip.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {values.map((value) => (
            <article
              key={value.title}
              className="bg-[#fdf1e1] text-[#111411] border border-[#fdf1e1]/45 rounded-3xl p-6 shadow-[0_18px_52px_rgba(2,47,64,0.16)]"
            >
              <span className="inline-flex w-11 h-11 rounded-full bg-[#111411] items-center justify-center mb-4">
                <value.icon className="w-5 h-5 text-[#fdf1e1]" />
              </span>
              <h3 className="font-display text-xl font-medium text-[#111411] tracking-tight">
                {value.title}
              </h3>
              <p className="mt-2 text-sm text-[#111411]/75 leading-relaxed">{value.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
