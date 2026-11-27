import 'server-only'

import { cache } from 'react'
import {
  travelPackages,
  packagesForDestination as staticPackagesForDestination,
  fromPrice as staticFromPrice,
  packageDestinations as staticPackageDestinations,
  popularPackages as staticPopularPackages,
  homepagePackages as staticHomepagePackages,
  countByCategory as staticCountByCategory,
  type PackageCategory,
  type TravelPackage,
} from '@/src/data/packages'

/**
 * Static data queries backed by src/data/packages.ts.
 * Wrapped in React's cache() so repeated calls across a render pass share work.
 */
const publishedPackages = () =>
  travelPackages.filter((p) => p.status !== 'draft')

export const listPackages = cache(
  async (includeDrafts = false): Promise<TravelPackage[]> => {
    return includeDrafts ? travelPackages : publishedPackages()
  }
)

export const getPackageBySlug = cache(
  async (slug: string, includeDrafts = false): Promise<TravelPackage | undefined> => {
    const list = includeDrafts ? travelPackages : publishedPackages()
    return list.find((p) => p.slug === slug)
  }
)

/** Slugs only — generateStaticParams does not need whole records. */
export const packageSlugs = cache(async (): Promise<string[]> => {
  return publishedPackages().map((p) => p.slug)
})

/** Every package running to a destination, cheapest first. */
export const packagesForDestination = cache(async (destinationSlug: string): Promise<TravelPackage[]> => {
  return staticPackagesForDestination(destinationSlug)
})

/**
 * Destinations carry no price of their own — the "from" figure a place shows is
 * simply its cheapest package. Returns 0 when nothing runs there yet.
 */
export const fromPrice = cache(async (destinationSlug: string): Promise<number> => {
  return staticFromPrice(destinationSlug)
})

/** Unique destinations present in the package list — powers the destination filter. */
export const packageDestinations = cache(async (): Promise<{ slug: string; name: string }[]> => {
  return staticPackageDestinations
})

/** Most-reviewed first — the fallback ordering for the homepage strip. */
export const popularPackages = cache(async (limit = 6): Promise<TravelPackage[]> => {
  return staticPopularPackages(limit)
})

/** Hand-picked homepage packages with popular fallback. */
export const homepagePackages = cache(async (limit = 6): Promise<TravelPackage[]> => {
  return staticHomepagePackages(limit)
})

/** How many packages sit in each category — shown on the filter chips. */
export const countByCategory = cache(async (category: PackageCategory | 'all'): Promise<number> => {
  return staticCountByCategory(category)
})

/**
 * Cheapest trip per destination slug, for every destination at once.
 *
 * Client Components (DestinationExplorer) cannot call fromPrice() themselves,
 * and calling it per card would be one pass over the package list per card.
 * This builds the whole map in a single pass.
 */
export const fromPriceMap = cache(async (): Promise<Record<string, number>> => {
  const all = await listPackages()
  const map: Record<string, number> = {}

  for (const pkg of all) {
    const current = map[pkg.destinationSlug]
    if (current === undefined || pkg.price < current) map[pkg.destinationSlug] = pkg.price
  }
  return map
})
