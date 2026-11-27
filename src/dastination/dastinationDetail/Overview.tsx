import type { Destination } from '@/src/data/destinations'
import QuickFacts from './QuickFacts'

export default function Overview({ dest }: { dest: Destination }) {
  return (
    <section className="py-16 bg-[#0b1110]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#fdf1e1] mb-4">
              About {dest.name}
            </h2>
            <div className="w-10 h-px bg-[#fdf1e1]/30 mb-6" />
            <p className="text-[#fdf1e1]/75 leading-relaxed">{dest.overview}</p>

            <h3 className="font-display text-2xl font-medium text-[#fdf1e1] mt-10 mb-5">
              Known For
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {dest.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-3 bg-[#111917] border border-[#fdf1e1]/12 rounded-2xl px-4 py-3.5"
                >
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#fdf1e1] text-[#111411] text-xs font-bold flex items-center justify-center flex-shrink-0">
                    ✓
                  </span>
                  <span className="text-sm text-[#fdf1e1]/85">{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <QuickFacts dest={dest} />
        </div>
      </div>
    </section>
  )
}
