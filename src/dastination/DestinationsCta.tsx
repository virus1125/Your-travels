import Link from 'next/link'

export default function DestinationsCta() {
  return (
    <section className="py-20 bg-[#0b1110]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#fdf1e1] text-[#111411] border border-[#fdf1e1]/50 rounded-3xl px-6 sm:px-12 py-14 text-center shadow-[0_18px_52px_rgba(2,47,64,0.2)]">
          <p className="text-xs uppercase tracking-[0.2em] text-[#111411]/55 mb-3">
            Cannot Find Your Place?
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#111411] max-w-2xl mx-auto leading-[1.02]">
            Tell us where you want to go. We will build the trip around it.
          </h2>
          <p className="mt-5 text-sm text-[#111411]/70 max-w-xl mx-auto leading-relaxed">
            Custom routes, private departures and corporate offsites — send us the dates and the
            group size and you will have a costed itinerary within 24 hours.
          </p>

          <div className="mt-9 flex flex-wrap gap-3 justify-center">
            <Link
              href="#contact"
              className="bg-[#111411] text-[#fdf1e1] text-sm font-semibold px-8 py-3 rounded-full hover:bg-[#232a28] transition-colors"
            >
              Plan a Custom Trip
            </Link>
            <Link
              href="/packages"
              className="border border-[#111411]/30 text-[#111411] text-sm font-semibold px-8 py-3 rounded-full hover:bg-[#111411]/5 transition-colors"
            >
              Browse All Packages
            </Link>
          </div>

          <p className="mt-7 text-xs text-[#111411]/55">
            Or call us on{' '}
            <a
              href="tel:+919876543210"
              className="text-[#111411] font-semibold hover:underline transition-colors"
            >
              +91 98765 43210
            </a>{' '}
            · Mon–Sat, 9 AM – 7 PM
          </p>
        </div>
      </div>
    </section>
  )
}
