import Link from 'next/link'
import { formatPrice, type TravelPackage } from '@/src/data/packages'

export default function BookingSidebar({ pkg }: { pkg: TravelPackage }) {
  return (
    <aside>
      <div className="sticky top-24 space-y-6">
        {/* Price + CTAs (Cream signature card) */}
        <div className="bg-[#fdf1e1] text-[#111411] border border-[#fdf1e1]/50 rounded-3xl shadow-[0_18px_52px_rgba(2,47,64,0.2)] p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[#111411]/55 mb-1">
            Book This Trip
          </p>
          <p className="font-display text-4xl font-medium text-[#111411] mb-1">
            {formatPrice(pkg.price)}
            {pkg.oldPrice && (
              <span className="font-sans ml-2 text-base font-normal text-[#111411]/45 line-through">
                {formatPrice(pkg.oldPrice)}
              </span>
            )}
          </p>
          <p className="text-xs text-[#111411]/60 mb-6">
            per person · {pkg.durationDays} Days / {pkg.durationNights} Nights
          </p>
          <Link
            href="#contact"
            className="block w-full text-center bg-[#111411] text-[#fdf1e1] text-sm font-semibold py-3.5 rounded-full hover:bg-[#232a28] transition-colors"
          >
            Enquire Now
          </Link>
          <Link
            href="#contact"
            className="block w-full text-center border border-[#111411] text-[#111411] text-sm font-semibold py-3 rounded-full hover:bg-[#111411] hover:text-[#fdf1e1] transition-colors mt-3"
          >
            Get a Custom Quote
          </Link>
        </div>

        {/* Included */}
        <div className="bg-[#111917] border border-[#fdf1e1]/15 rounded-3xl p-6">
          <h3 className="text-xs font-semibold text-[#79b7dd] uppercase tracking-[0.18em] mb-4">
            What&apos;s Included
          </h3>
          <ul className="space-y-2.5">
            {pkg.included.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-[#fdf1e1]/80">
                <span className="text-[#79b7dd] font-bold flex-shrink-0">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Excluded */}
        <div className="bg-[#111917] border border-[#fdf1e1]/15 rounded-3xl p-6">
          <h3 className="text-xs font-semibold text-[#fdf1e1]/55 uppercase tracking-[0.18em] mb-4">
            Not Included
          </h3>
          <ul className="space-y-2.5">
            {pkg.excluded.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-[#fdf1e1]/65">
                <span className="text-[#fdf1e1]/35 font-bold flex-shrink-0">✗</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Help */}
        <div className="bg-[#141e1b] border border-[#fdf1e1]/15 rounded-3xl p-6 text-[#fdf1e1]">
          <h3 className="font-display text-xl font-medium mb-2">Need Help Planning?</h3>
          <p className="text-xs text-[#fdf1e1]/65 leading-relaxed mb-4">
            Our travel experts are available Mon–Sat, 9 AM – 7 PM.
          </p>
          <a
            href="tel:+919876543210"
            className="block text-center bg-[#fdf1e1] text-[#111411] text-sm font-semibold py-2.5 rounded-full hover:bg-white transition-colors"
          >
            📞 Call Us Now
          </a>
        </div>
      </div>
    </aside>
  )
}
