import { homepageDestinations, listDestinations } from '@/src/lib/queries/destinations'
import { listPackages } from '@/src/lib/queries/packages'
import CinemaHeroClient from './CinemaHeroClient'

export default async function Hero() {
  const [sights, allDestinations, allPackages] = await Promise.all([
    homepageDestinations(5),
    listDestinations(),
    listPackages(),
  ])

  return (
    <CinemaHeroClient
      sights={sights}
      destinationCount={allDestinations.length}
      packageCount={allPackages.length}
    />
  )
}
