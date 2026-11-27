import Link from 'next/link'
import { Heart, Users, Mountain, Landmark } from 'lucide-react'
import { type PackageCategory } from '@/src/data/packages'
import { listPackages } from '@/src/lib/queries/packages'

const quickLinks: { id: PackageCategory; label: string; icon: typeof Users }[] = [
  { id: 'family', label: 'Family', icon: Users },
  { id: 'honeymoon', label: 'Honeymoon', icon: Heart },
  { id: 'adventure', label: 'Adventure', icon: Mountain },
  { id: 'pilgrimage', label: 'Pilgrimage', icon: Landmark },
]

export default async function PackagesHero() {
  const packages = await listPackages()
  const lowest = packages.length ? Math.min(...packages.map((p) => p.price)) : 0
  const countFor = (id: PackageCategory | 'all') =>
    id === 'all' ? packages.length : packages.filter((p) => p.categories.includes(id)).length

  return (
    <section className="relative min-h-[460px] h-auto lg:h-[62vh] pt-20 pb-10 sm:pb-12 flex items-end overflow-hidden bg-[#0b1110]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/spiti.jpg')" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0b1110] via-[#0b1110]/55 to-[#0b1110]/30"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <nav className="flex items-center gap-2 text-xs text-[#fdf1e1]/65 mb-4" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#fdf1e1] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#fdf1e1]">Packages</span>
        </nav>

        <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-2">
          {packages.length} Curated Trips
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-medium text-[#fdf1e1] max-w-3xl leading-[0.98] tracking-tight">
          Find the Package That Fits Your Trip
        </h1>
        <p className="mt-4 text-[#fdf1e1]/80 text-sm sm:text-base max-w-2xl leading-relaxed">
          Family holidays, honeymoons, high-altitude expeditions, temple circuits and safari
          weekends — filter by theme, destination, length and budget until one of them is obviously
          yours. Starting at ₹{lowest.toLocaleString('en-IN')} per person.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {quickLinks.map((link) => (
            <Link
              key={link.id}
              href={`/packages?category=${link.id}#browse`}
              className="inline-flex items-center gap-2 bg-[#fdf1e1]/12 backdrop-blur-sm border border-[#fdf1e1]/20 text-[#fdf1e1] text-sm px-4 py-2.5 rounded-full hover:bg-[#fdf1e1] hover:text-[#111411] transition-colors"
            >
              <link.icon className="w-4 h-4" />
              {link.label}
              <span className="opacity-65 text-xs">{countFor(link.id)}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
