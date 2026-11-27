import type { Metadata } from 'next'
import Link from 'next/link'
import { Compass, Home, MapPinned, Package } from 'lucide-react'
import Header from '@/src/components/Header'
import Footer from '@/src/components/Footer'

export const metadata: Metadata = {
  title: 'Page not found — Your Travels',
  robots: { index: false, follow: true },
}

const routes = [
  { href: '/', label: 'Home', hint: 'Start from the beginning', icon: Home },
  { href: '/packages', label: 'Packages', hint: 'Every trip we run', icon: Package },
  {
    href: '/destination',
    label: 'Destinations',
    hint: 'Place guides and things to do',
    icon: MapPinned,
  },
]

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="pt-16 min-h-[75vh] flex items-center bg-[#0b1110]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center">
          <span className="inline-flex w-14 h-14 rounded-3xl bg-[#fdf1e1] items-center justify-center mb-6">
            <Compass className="w-6 h-6 text-[#111411]" />
          </span>

          <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-2">Error 404</p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#fdf1e1] tracking-tight">
            This page has wandered off
          </h1>
          <div className="mt-5 w-12 h-px bg-[#fdf1e1]/30 mx-auto" />

          <p className="mt-6 text-[#fdf1e1]/70 leading-relaxed">
            The page you are looking for does not exist. It may have moved, or the trip it
            described may no longer be running.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
            {routes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className="bg-[#111917] border border-[#fdf1e1]/15 rounded-3xl p-4 hover:border-[#fdf1e1]/50 transition-colors"
              >
                <route.icon className="w-5 h-5 text-[#79b7dd] mb-2" />
                <p className="font-display text-lg font-medium text-[#fdf1e1]">{route.label}</p>
                <p className="text-xs text-[#fdf1e1]/55 mt-0.5 leading-relaxed">{route.hint}</p>
              </Link>
            ))}
          </div>

          <p className="mt-10 text-sm text-[#fdf1e1]/55">
            Still stuck?{' '}
            <Link
              href="/#contact"
              className="font-semibold text-[#fdf1e1] underline underline-offset-4 hover:text-[#79b7dd]"
            >
              Send us an enquiry
            </Link>{' '}
            and we will point you the right way.
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}
