import { useEffect, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { scrollToSection } from '../utils/scrollToSection'
import { usePageMeta } from '../utils/usePageMeta'
import { useSearch } from '../context/SearchContext'
import { FlightDeals } from '../components/FlightDeals'
import { Hero } from '../components/Hero'
import { Partners } from '../components/Partners'
import { PackageGrid } from '../components/PackageGrid'
import { DestinationGrid } from '../components/DestinationGrid'
import { SearchSummary } from '../components/SearchSummary'
import { GuestReviews } from '../components/GuestReviews'
import { QuoteDestinationChips } from '../components/QuoteDestinationChips'
import { TripPlannerPromo } from '../components/TripPlannerPromo'
import { TrustBar } from '../components/TrustBar'
import {
  destinations,
  experienceTours,
  familyPackages,
  partners,
} from '../data/homeContent'

function matchesQuery(text, q) {
  return text.toLowerCase().includes(q)
}

export function Home() {
  const location = useLocation()
  const navigate = useNavigate()
  const { query } = useSearch()

  const q = query.trim().toLowerCase()

  const filteredDestinations = useMemo(() => {
    if (!q) return destinations
    return destinations.filter(
      (d) => matchesQuery(d.name, q) || matchesQuery(d.href, q),
    )
  }, [q])

  const filteredFamily = useMemo(() => {
    if (!q) return familyPackages
    return familyPackages.filter(
      (p) =>
        matchesQuery(p.title, q) ||
        matchesQuery(p.nights || '', q) ||
        matchesQuery(p.href, q),
    )
  }, [q])

  const filteredExperiences = useMemo(() => {
    if (!q) return experienceTours
    return experienceTours.filter(
      (p) => matchesQuery(p.title, q) || matchesQuery(p.href, q),
    )
  }, [q])

  const packageCount = filteredFamily.length + filteredExperiences.length

  usePageMeta({
    title: 'Roam & Home Holidays — Custom trips & tour packages',
    description:
      'Family and group holidays, Dubai experiences, and flight-inclusive deals from India. Create your quote or chat on WhatsApp.',
    path: '/',
  })

  useEffect(() => {
    if (location.pathname !== '/') return undefined

    const sectionId =
      location.state?.scrollTo || location.hash.replace(/^#/, '')
    if (!sectionId) return undefined

    const timer = window.setTimeout(() => {
      if (scrollToSection(sectionId) && location.state?.scrollTo) {
        navigate(
          { pathname: '/', hash: `#${sectionId}` },
          { replace: true, state: null },
        )
      }
    }, 120)

    return () => window.clearTimeout(timer)
  }, [location.pathname, location.state, location.hash, navigate])

  return (
    <>
      <Hero />
      <TrustBar />
      <QuoteDestinationChips />
      <GuestReviews />
      <TripPlannerPromo />
      <SearchSummary
        destinationCount={filteredDestinations.length}
        packageCount={packageCount}
      />
      <DestinationGrid
        destinations={filteredDestinations}
        collapseWhenIdle={!q}
      />
      <PackageGrid
        id="packages"
        eyebrow="Family & groups"
        title="Family & Group Travel Focus"
        subtitle="Thoughtfully bundled tours for families, friends, and celebrations."
        packages={filteredFamily}
        showNights
        variant="muted"
        emptyMessage="No packages match your search. Clear the search or browse all destinations above."
      />
      <PackageGrid
        id="experiences"
        eyebrow="Dubai & beyond"
        title="Your Perfect Escape Awaits"
        subtitle="Day experiences and add-ons to elevate your Dubai holiday."
        packages={filteredExperiences.map((t) => ({
          ...t,
          nights: '',
        }))}
        showNights={false}
        tallContent
        emptyMessage="No experiences match your search. Try “Dubai”, “cruise”, or clear the search."
      />
      <Partners logos={partners} />
      <FlightDeals />
    </>
  )
}