import 'server-only'

import { cache } from 'react'
import {
  destinations as staticDestinations,
  countByRegion as staticCountByRegion,
  homepageDestinations as staticHomepageDestinations,
  popularDestinations as staticPopularDestinations,
  type Destination,
  type Region,
} from '@/src/data/destinations'

/**
 * Static data queries backed by src/data/destinations.ts.
 * Wrapped in React's cache() so repeated calls across a render pass share work.
 */
const publishedDestinations = () =>
  staticDestinations.filter((d) => d.status !== 'draft')

export const listDestinations = cache(
  async (includeDrafts = false): Promise<Destination[]> => {
    return includeDrafts ? staticDestinations : publishedDestinations()
  }
)

export const getDestinationBySlug = cache(
  async (slug: string, includeDrafts = false): Promise<Destination | undefined> => {
    const list = includeDrafts ? staticDestinations : publishedDestinations()
    return list.find((d) => d.slug === slug)
  }
)

/** Slugs only — for generateStaticParams, which does not need whole records. */
export const destinationSlugs = cache(async (): Promise<string[]> => {
  return publishedDestinations().map((d) => d.slug)
})

export const countByRegion = cache(async (region: Region | 'All'): Promise<number> => {
  return staticCountByRegion(region)
})

/** Most-reviewed first. */
export const popularDestinations = cache(async (limit = 6): Promise<Destination[]> => {
  return staticPopularDestinations(limit)
})

/** Hand-picked homepage destinations with popular fallback. */
export const homepageDestinations = cache(async (limit = 6): Promise<Destination[]> => {
  return staticHomepageDestinations(limit)
})
