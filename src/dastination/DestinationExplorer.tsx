'use client'

import { useCallback, useMemo, useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import DestinationCard from './DestinationCard'
import Pagination from '@/src/components/Pagination'
import {
  regions,
  experiences,
  difficulties,
  destinationSortOptions,
  type Destination,
  type Region,
  type Experience,
  type DestinationSortId,
} from '@/src/data/destinations'

/**
 * Filtering and sorting stay on the client — they are instant and need no round
 * trip — but the data itself now comes from the server page as props, because a
 * Client Component cannot query the database.
 *
 * `prices` maps a destination slug to its cheapest trip. It is passed in rather
 * than derived here for the same reason: working it out means reading the whole
 * packages table.
 */
export default function DestinationExplorer({
  destinations,
  prices,
}: {
  destinations: Destination[]
  prices: Record<string, number>
}) {
  // Stable across renders so the filter memo below is not invalidated every time.
  const priceOf = useCallback((slug: string) => prices[slug] ?? 0, [prices])

  /** Nine fills three rows of the three-column grid exactly. */
  const PER_PAGE = 9
  const [page, setPage] = useState(1)

  const [query, setQuery]           = useState('')
  const [region, setRegion]         = useState<Region | 'All'>('All')
  const [experience, setExperience] = useState<Experience | 'All'>('All')
  const [difficulty, setDifficulty] = useState<string>('All')
  const [sort, setSort]             = useState<DestinationSortId>('popular')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()

    const list = destinations.filter((d) => {
      if (region !== 'All' && d.region !== region) return false
      if (experience !== 'All' && !d.experiences.includes(experience)) return false
      if (difficulty !== 'All' && d.difficulty !== difficulty) return false
      if (q) {
        const haystack = `${d.name} ${d.tagline} ${d.blurb} ${d.region} ${d.experiences.join(' ')}`
        if (!haystack.toLowerCase().includes(q)) return false
      }
      return true
    })

    const sorted = [...list]
    switch (sort) {
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating)
        break
      case 'price-low':
        sorted.sort((a, b) => priceOf(a.slug) - priceOf(b.slug))
        break
      case 'price-high':
        sorted.sort((a, b) => priceOf(b.slug) - priceOf(a.slug))
        break
      case 'name':
        sorted.sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        sorted.sort((a, b) => b.reviews - a.reviews)
    }
    return sorted
  }, [destinations, priceOf, query, region, experience, difficulty, sort])

  // Any filter change invalidates the current page — page 3 of a 1-page result
  // would render empty. Adjusted during render rather than in an effect: an
  // effect would paint the stale page first.
  const filterKey = `${query}|${region}|${experience}|${difficulty}|${sort}`
  const [lastFilters, setLastFilters] = useState(filterKey)
  if (filterKey !== lastFilters) {
    setLastFilters(filterKey)
    setPage(1)
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const activeCount =
    (region !== 'All' ? 1 : 0) +
    (experience !== 'All' ? 1 : 0) +
    (difficulty !== 'All' ? 1 : 0) +
    (query.trim() ? 1 : 0)

  function reset() {
    setQuery('')
    setRegion('All')
    setExperience('All')
    setDifficulty('All')
    setSort('popular')
  }

  return (
    <section id="explore" className="py-14 sm:py-24 bg-[#0b1110]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#79b7dd] mb-3">Browse &amp; Filter</p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#fdf1e1] tracking-tight">
            Explore All Destinations
          </h2>
          <div className="mt-4 sm:mt-5 w-12 h-px bg-[#fdf1e1]/30 mx-auto" />
        </div>

        {/* ── Search + sort bar ── */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#fdf1e1]/45" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search destinations, regions or experiences…"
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
            onChange={(e) => setSort(e.target.value as DestinationSortId)}
            className="border border-[#fdf1e1]/15 rounded-full px-5 py-3 text-sm text-[#fdf1e1] focus:outline-none focus:border-[#fdf1e1]/60 transition-colors bg-[#111917]"
            aria-label="Sort destinations"
          >
            {destinationSortOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* ── Region chips ── */}
        <div className={`${filtersOpen ? 'block' : 'hidden'} sm:block`}>
          <div className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap gap-2 -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 mb-4">
            {regions.map((r) => (
              <button
                key={r}
                onClick={() => setRegion(r)}
                className={`shrink-0 text-sm px-4 py-2 rounded-full border transition-colors cursor-pointer ${
                  region === r
                    ? 'bg-[#fdf1e1] text-[#111411] border-[#fdf1e1]'
                    : 'bg-[#111917] text-[#fdf1e1]/85 border-[#fdf1e1]/15 hover:border-[#fdf1e1]/50'
                }`}
              >
                {r === 'All' ? 'All Regions' : r}
                <span className={region === r ? 'text-[#111411]/60 ml-1.5' : 'text-[#fdf1e1]/45 ml-1.5'}>
                  {r === 'All' ? destinations.length : destinations.filter((d) => d.region === r).length}
                </span>
              </button>
            ))}
          </div>

          {/* ── Experience + difficulty selects ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            <label className="block">
              <span className="block text-xs uppercase tracking-widest text-[#fdf1e1]/50 mb-2">
                Experience
              </span>
              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value as Experience | 'All')}
                className="w-full border border-[#fdf1e1]/15 rounded-2xl px-4 py-2.5 text-sm text-[#fdf1e1] focus:outline-none focus:border-[#fdf1e1]/60 transition-colors bg-[#111917]"
              >
                {experiences.map((exp) => (
                  <option key={exp} value={exp}>
                    {exp === 'All' ? 'All Experiences' : exp}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="block text-xs uppercase tracking-widest text-[#fdf1e1]/50 mb-2">
                Difficulty
              </span>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full border border-[#fdf1e1]/15 rounded-2xl px-4 py-2.5 text-sm text-[#fdf1e1] focus:outline-none focus:border-[#fdf1e1]/60 transition-colors bg-[#111917]"
              >
                {difficulties.map((d) => (
                  <option key={d} value={d}>
                    {d === 'All' ? 'Any Difficulty' : d}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* ── Result count + reset ── */}
        <div className="flex items-center justify-between border-t border-[#fdf1e1]/10 pt-5 mb-8">
          <p className="text-sm text-[#fdf1e1]/65">
            Showing{' '}
            <span className="font-semibold text-[#fdf1e1]">
              {filtered.length === 0 ? 0 : (page - 1) * PER_PAGE + 1}–{(page - 1) * PER_PAGE + visible.length}
            </span>{' '}
            of {filtered.length} destinations
          </p>
          {activeCount > 0 && (
            <button
              onClick={reset}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#fdf1e1]/75 hover:text-[#fdf1e1] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Clear filters
            </button>
          )}
        </div>

        {/* ── Grid ── */}
        {filtered.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {visible.map((dest) => (
                <DestinationCard key={dest.slug} dest={dest} from={priceOf(dest.slug)} />
              ))}
            </div>

            <Pagination page={page} totalPages={totalPages} onChange={setPage} className="mt-10" />
          </>
        ) : (
          <div className="text-center py-20 border border-dashed border-[#fdf1e1]/20 rounded-3xl">
            <p className="text-4xl mb-4">🧭</p>
            <h3 className="font-display text-2xl font-medium text-[#fdf1e1] mb-2">
              No destinations match that
            </h3>
            <p className="text-sm text-[#fdf1e1]/65 max-w-sm mx-auto mb-6">
              Try widening the region or clearing a filter — or tell us where you want to go and we
              will build the trip from scratch.
            </p>
            <button
              onClick={reset}
              className="bg-[#fdf1e1] text-[#111411] text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-white transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
