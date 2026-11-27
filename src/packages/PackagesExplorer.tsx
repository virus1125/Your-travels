'use client'

import { useMemo, useState } from 'react'
import {
  Search, X, SlidersHorizontal, Sparkles, Users, Heart, Mountain, Landmark,
  Binoculars, Palmtree, CalendarClock, Gem, Backpack, UsersRound,
} from 'lucide-react'
import PackageCard from './PackageCard'
import Pagination from '@/src/components/Pagination'
import {
  packageCategories,
  durationOptions,
  budgetOptions,
  sortOptions,
  type PackageCategory,
  type TravelPackage,
  type DurationId,
  type BudgetId,
  type SortId,
} from '@/src/data/packages'

// Data files stay pure — icon keys are resolved to components here.
const icons = {
  sparkles: Sparkles,
  users: Users,
  heart: Heart,
  mountain: Mountain,
  landmark: Landmark,
  binoculars: Binoculars,
  palmtree: Palmtree,
  calendarclock: CalendarClock,
  gem: Gem,
  backpack: Backpack,
  usersround: UsersRound,
} as const

/**
 * Filtering and sorting stay on the client, but the packages themselves now
 * arrive as props — a Client Component cannot query the database.
 *
 * `destinations` is the filter's option list, derived server-side from the
 * packages that actually run somewhere.
 */
export default function PackagesExplorer({
  packages,
  destinations,
  initialCategory = 'all',
  initialDestination = 'all',
}: {
  packages: TravelPackage[]
  destinations: { slug: string; name: string }[]
  initialCategory?: PackageCategory | 'all'
  initialDestination?: string
}) {
  /** Nine fills three rows of the three-column grid exactly. */
  const PER_PAGE = 9
  const [page, setPage] = useState(1)

  const countFor = (id: PackageCategory | 'all') =>
    id === 'all' ? packages.length : packages.filter((p) => p.categories.includes(id)).length

  const [category, setCategory]       = useState<PackageCategory | 'all'>(initialCategory)
  const [destination, setDestination] = useState<string>(initialDestination)
  const [duration, setDuration]       = useState<DurationId>('all')
  const [budget, setBudget]           = useState<BudgetId>('all')
  const [sort, setSort]               = useState<SortId>('popular')
  const [query, setQuery]             = useState('')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const activeCategory = packageCategories.find((c) => c.id === category)

  const filtered = useMemo(() => {
    const durationRange = durationOptions.find((d) => d.id === duration)!
    const budgetRange   = budgetOptions.find((b) => b.id === budget)!
    const q = query.trim().toLowerCase()

    const list = packages.filter((p) => {
      if (category !== 'all' && !p.categories.includes(category)) return false
      if (destination !== 'all' && p.destinationSlug !== destination) return false
      if (p.durationDays < durationRange.min || p.durationDays > durationRange.max) return false
      if (p.price < budgetRange.min || p.price > budgetRange.max) return false
      if (q) {
        const haystack = `${p.title} ${p.destinationName} ${p.region} ${p.summary} ${p.categories.join(' ')} ${p.highlights.join(' ')}`
        if (!haystack.toLowerCase().includes(q)) return false
      }
      return true
    })

    const sorted = [...list]
    switch (sort) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'duration':
        sorted.sort((a, b) => a.durationDays - b.durationDays)
        break
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating)
        break
      default:
        sorted.sort((a, b) => b.reviews - a.reviews)
    }
    return sorted
  }, [packages, category, destination, duration, budget, sort, query])

  // Any filter change invalidates the current page — page 4 of a 2-page result
  // would render empty. Adjusted during render rather than in an effect: an
  // effect would paint the stale page first.
  const filterKey = `${category}|${destination}|${duration}|${budget}|${sort}|${query}`
  const [lastFilters, setLastFilters] = useState(filterKey)
  if (filterKey !== lastFilters) {
    setLastFilters(filterKey)
    setPage(1)
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const activeCount =
    (category !== 'all' ? 1 : 0) +
    (destination !== 'all' ? 1 : 0) +
    (duration !== 'all' ? 1 : 0) +
    (budget !== 'all' ? 1 : 0) +
    (query.trim() ? 1 : 0)

  function reset() {
    setCategory('all')
    setDestination('all')
    setDuration('all')
    setBudget('all')
    setSort('popular')
    setQuery('')
  }

  return (
    <section id="browse" className="py-14 sm:py-24 bg-[#0b1110] scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-3">Browse by Theme</p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#fdf1e1] tracking-tight">
            Pick Your Kind of Trip
          </h2>
          <div className="mt-4 sm:mt-5 w-12 h-px bg-[#fdf1e1]/30 mx-auto" />
        </div>

        {/* ── Category chips (horizontal swipe row on mobile portrait) ── */}
        <div className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center gap-2.5 sm:gap-3 -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 mb-3">
          {packageCategories.map((cat) => {
            const Icon = icons[cat.icon as keyof typeof icons] ?? Sparkles
            const isActive = category === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                aria-pressed={isActive}
                className={`shrink-0 inline-flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-full border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#fdf1e1] text-[#111411] border-[#fdf1e1]'
                    : 'bg-[#111917] text-[#fdf1e1]/85 border-[#fdf1e1]/15 hover:border-[#fdf1e1]/50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.label}
                <span className={isActive ? 'text-[#111411]/60' : 'text-[#fdf1e1]/45'}>
                  {countFor(cat.id)}
                </span>
              </button>
            )
          })}
        </div>

        {/* Active category blurb */}
        {activeCategory && (
          <p className="text-center text-sm text-[#fdf1e1]/65 mb-8 sm:mb-10 max-w-xl mx-auto">
            {activeCategory.description}
          </p>
        )}

        {/* ── Search + sort ── */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#fdf1e1]/45" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search packages, destinations or activities…"
              className="w-full bg-[#111917] border border-[#fdf1e1]/15 rounded-full pl-11 pr-10 py-3 text-base sm:text-sm text-[#fdf1e1] placeholder:text-[#fdf1e1]/40 focus:outline-none focus:border-[#fdf1e1]/60 transition-colors"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#fdf1e1]/50 hover:text-[#fdf1e1]"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="sm:hidden inline-flex items-center justify-center gap-2 bg-[#111917] border border-[#fdf1e1]/15 rounded-full px-5 py-3 text-sm font-medium text-[#fdf1e1] hover:border-[#fdf1e1]/50 transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            {activeCount > 0 && (
              <span className="bg-[#fdf1e1] text-[#111411] text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {activeCount}
              </span>
            )}
          </button>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortId)}
            className="border border-[#fdf1e1]/15 rounded-full px-5 py-3 text-sm text-[#fdf1e1] bg-[#111917] focus:outline-none focus:border-[#fdf1e1]/60 transition-colors"
            aria-label="Sort packages"
          >
            {sortOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* ── Destination / duration / budget ── */}
        <div className={`${filtersOpen ? 'grid' : 'hidden'} sm:grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6`}>
          <label className="block">
            <span className="block text-xs uppercase tracking-widest text-[#fdf1e1]/50 mb-2">
              Destination
            </span>
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full border border-[#fdf1e1]/15 rounded-2xl px-4 py-2.5 text-sm text-[#fdf1e1] bg-[#111917] focus:outline-none focus:border-[#fdf1e1]/60 transition-colors"
            >
              <option value="all">All Destinations</option>
              {destinations.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="block text-xs uppercase tracking-widest text-[#fdf1e1]/50 mb-2">
              Trip Length
            </span>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value as DurationId)}
              className="w-full border border-[#fdf1e1]/15 rounded-2xl px-4 py-2.5 text-sm text-[#fdf1e1] bg-[#111917] focus:outline-none focus:border-[#fdf1e1]/60 transition-colors"
            >
              {durationOptions.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="block text-xs uppercase tracking-widest text-[#fdf1e1]/50 mb-2">
              Budget per Person
            </span>
            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value as BudgetId)}
              className="w-full border border-[#fdf1e1]/15 rounded-2xl px-4 py-2.5 text-sm text-[#fdf1e1] bg-[#111917] focus:outline-none focus:border-[#fdf1e1]/60 transition-colors"
            >
              {budgetOptions.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* ── Result count + reset ── */}
        <div className="flex items-center justify-between border-t border-[#fdf1e1]/10 pt-5 mb-8">
          <p className="text-sm text-[#fdf1e1]/65">
            Showing{' '}
            <span className="font-semibold text-[#fdf1e1]">
              {filtered.length === 0 ? 0 : (page - 1) * PER_PAGE + 1}–{(page - 1) * PER_PAGE + visible.length}
            </span>{' '}
            of {filtered.length} packages
          </p>
          {activeCount > 0 && (
            <button
              onClick={reset}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#fdf1e1]/75 hover:text-[#fdf1e1] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Clear all filters
            </button>
          )}
        </div>

        {/* ── Grid ── */}
        {filtered.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {visible.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>

            <Pagination page={page} totalPages={totalPages} onChange={setPage} className="mt-10" />
          </>
        ) : (
          <div className="text-center py-20 border border-dashed border-[#fdf1e1]/20 rounded-3xl">
            <p className="text-4xl mb-4">🎒</p>
            <h3 className="font-display text-2xl font-medium text-[#fdf1e1] mb-2">
              No packages match those filters
            </h3>
            <p className="text-sm text-[#fdf1e1]/65 max-w-sm mx-auto mb-6">
              Loosen the budget or trip length — or send us your dates and we will build a custom
              itinerary at your price point.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <button
                onClick={reset}
                className="bg-[#fdf1e1] text-[#111411] text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-white transition-colors cursor-pointer"
              >
                Reset filters
              </button>
              <a
                href="#contact"
                className="border border-[#fdf1e1]/40 text-[#fdf1e1] text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-[#fdf1e1]/10 transition-colors"
              >
                Request a custom trip
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
