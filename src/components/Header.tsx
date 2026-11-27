'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const destinations = [
  { name: 'Ladakh', slug: 'ladakh' },
  { name: 'Manali', slug: 'manali' },
  { name: 'Spiti Valley', slug: 'spiti' },
  { name: 'Kedarnath', slug: 'kedarnath' },
  { name: 'Rishikesh', slug: 'rishikesh' },
  { name: 'Ranthambore', slug: 'ranthambore' },
  { name: 'Varanasi', slug: 'varanasi' },
  { name: 'Andaman Islands', slug: 'andaman' },
]

const navLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'Packages', href: '/packages' },
  { label: 'Destinations', href: '/destination', hasDropdown: true },
  { label: 'Testimonials', href: '/#testimonials' },
  { label: 'Contact', href: '/#contact' },
]

/** Route links get client-side navigation; same-page anchors stay plain <a>. */
const isRoute = (href: string) => !href.includes('#')

export default function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [destMobileOpen, setDestMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isTransparent = pathname === '/' && !scrolled && !menuOpen

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isTransparent
          ? 'bg-transparent'
          : 'bg-[#0b1110]/85 backdrop-blur-md border-b border-[#fdf1e1]/10 shadow-[0_12px_36px_rgba(0,0,0,0.28)]'
      }`}
      aria-label="Primary navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-full bg-[#fdf1e1]/15 border border-[#fdf1e1]/30 flex items-center justify-center flex-shrink-0 group-hover:bg-[#fdf1e1] transition-colors">
              <svg
                className="w-4 h-4 text-[#fdf1e1] group-hover:text-[#111411] transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"
                />
              </svg>
            </div>
            <div className="leading-tight">
              <span className="block font-display text-xl sm:text-2xl font-medium text-[#fdf1e1] tracking-tight drop-shadow-[0_2px_16px_rgba(0,0,0,0.25)]">
                Your Travels
              </span>
              <span className="block text-[10px] text-[#fdf1e1]/65 tracking-[0.22em] uppercase">
                Tours &amp; Trips
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-9" aria-label="Main menu">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div key={link.href} className="relative group">
                  <Link
                    href={link.href}
                    className="flex items-center gap-1.5 text-[15px] text-[#fdf1e1]/85 hover:text-[#fdf1e1] transition-colors font-medium py-5 drop-shadow-[0_2px_16px_rgba(0,0,0,0.2)]"
                  >
                    {link.label}
                    <svg
                      className="w-3.5 h-3.5 text-[#fdf1e1]/60 group-hover:text-[#fdf1e1] transition-colors mt-px"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </Link>

                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="bg-[#111917] border border-[#fdf1e1]/15 rounded-3xl shadow-[0_24px_64px_rgba(0,0,0,0.5)] p-3.5 w-96 overflow-hidden">
                      <div className="grid grid-cols-2 gap-1">
                        {destinations.map((dest) => (
                          <Link
                            key={dest.slug}
                            href={`/destination/${dest.slug}`}
                            className="flex items-center gap-2.5 px-3 py-2.5 text-sm text-[#fdf1e1]/85 hover:bg-[#fdf1e1]/10 hover:text-[#fdf1e1] rounded-xl transition-colors"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#79b7dd] flex-shrink-0" />
                            {dest.name}
                          </Link>
                        ))}
                      </div>
                      <Link
                        href="/destination"
                        className="mt-2.5 block text-center text-xs font-semibold text-[#fdf1e1] border-t border-[#fdf1e1]/10 pt-3 hover:text-[#79b7dd] transition-colors"
                      >
                        View all destinations →
                      </Link>
                    </div>
                  </div>
                </div>
              ) : isRoute(link.href) ? (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[15px] text-[#fdf1e1]/85 hover:text-[#fdf1e1] transition-colors font-medium drop-shadow-[0_2px_16px_rgba(0,0,0,0.2)]"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[15px] text-[#fdf1e1]/85 hover:text-[#fdf1e1] transition-colors font-medium drop-shadow-[0_2px_16px_rgba(0,0,0,0.2)]"
                >
                  {link.label}
                </a>
              )
            )}
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center bg-[#fdf1e1] text-[#111411] text-sm font-semibold px-5 py-2.5 rounded-full shadow-[0_12px_30px_rgba(0,0,0,0.2)] hover:bg-white transition-colors"
            >
              Submit Enquiry
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-full text-[#fdf1e1] hover:bg-[#fdf1e1]/10 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0b1110]/95 backdrop-blur-md border-t border-[#fdf1e1]/10 px-4 py-5 space-y-1">
          {navLinks.map((link) =>
            link.hasDropdown ? (
              <div key={link.href}>
                <button
                  onClick={() => setDestMobileOpen(!destMobileOpen)}
                  className="w-full flex items-center justify-between text-sm text-[#fdf1e1]/85 font-medium hover:text-[#fdf1e1] py-2.5"
                >
                  {link.label}
                  <svg
                    className={`w-4 h-4 text-[#fdf1e1]/60 transition-transform duration-200 ${
                      destMobileOpen ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {destMobileOpen && (
                  <div className="pl-4 pb-2 space-y-1 border-l border-[#fdf1e1]/15 ml-1">
                    <Link
                      href="/destination"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 text-sm font-semibold text-[#fdf1e1] py-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#79b7dd] flex-shrink-0" />
                      All Destinations
                    </Link>
                    {destinations.map((dest) => (
                      <Link
                        key={dest.slug}
                        href={`/destination/${dest.slug}`}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2 text-sm text-[#fdf1e1]/75 hover:text-[#fdf1e1] py-1.5"
                      >
                        <span className="w-1 h-1 rounded-full bg-[#fdf1e1]/40 flex-shrink-0" />
                        {dest.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : isRoute(link.href) ? (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block text-sm text-[#fdf1e1]/85 font-medium hover:text-[#fdf1e1] py-2.5"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block text-sm text-[#fdf1e1]/85 font-medium hover:text-[#fdf1e1] py-2.5"
              >
                {link.label}
              </a>
            )
          )}

          <Link
            href="/#contact"
            onClick={() => setMenuOpen(false)}
            className="block w-full text-center bg-[#fdf1e1] text-[#111411] text-sm font-semibold px-5 py-3 rounded-full hover:bg-white transition-colors mt-4"
          >
            Get a Quote
          </Link>
        </div>
      )}
    </header>
  )
}
