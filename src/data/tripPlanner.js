/** Curated highlights per destination — powers the trip planner “suggestions” step */

export const tripPlannerDestinations = {
  bali: {
    label: 'Bali',
    tagline: 'Culture, beaches, and wellness in one island',
    places: [
      {
        id: 'ubud',
        title: 'Ubud & Tegallalang rice terraces',
        description: 'Art markets, monkey forest, and lush valley views.',
        category: 'Culture',
        nights: 2,
      },
      {
        id: 'seminyak',
        title: 'Seminyak & Canggu coast',
        description: 'Beach clubs, cafés, and sunset evenings.',
        category: 'Beach',
        nights: 2,
      },
      {
        id: 'uluwatu',
        title: 'Uluwatu & cliff temples',
        description: 'Kecak dance, surf breaks, and ocean panoramas.',
        category: 'Sightseeing',
        nights: 1,
      },
      {
        id: 'nusa',
        title: 'Nusa Penida day trip',
        description: 'Kelingking Beach and crystal bays (boat from mainland).',
        category: 'Adventure',
        nights: 0,
      },
      {
        id: 'tanah-lot',
        title: 'Tanah Lot temple',
        description: 'Iconic sea temple — best at golden hour.',
        category: 'Culture',
        nights: 0,
      },
      {
        id: 'spa',
        title: 'Balinese spa & wellness',
        description: 'Couples massage and traditional healing rituals.',
        category: 'Relaxation',
        nights: 0,
      },
    ],
  },
  dubai: {
    label: 'Dubai',
    tagline: 'Skyline, desert, and family-friendly attractions',
    places: [
      {
        id: 'marina',
        title: 'Dubai Marina & JBR',
        description: 'Waterfront strolls, dining, and beach access.',
        category: 'City',
        nights: 2,
      },
      {
        id: 'desert',
        title: 'Desert safari & BBQ dinner',
        description: 'Dune bashing, camel rides, and cultural shows.',
        category: 'Adventure',
        nights: 0,
      },
      {
        id: 'burj',
        title: 'Burj Khalifa & Dubai Mall',
        description: 'At The Top views, fountain show, and shopping.',
        category: 'Sightseeing',
        nights: 0,
      },
      {
        id: 'old-dubai',
        title: 'Old Dubai & abra creek',
        description: 'Gold Souk, Al Fahidi, and heritage neighbourhoods.',
        category: 'Culture',
        nights: 1,
      },
      {
        id: 'palm',
        title: 'Palm Jumeirah & Atlantis',
        description: 'Aquaventure, beaches, and photo spots.',
        category: 'Family',
        nights: 1,
      },
      {
        id: 'dhow',
        title: 'Dhow cruise with dinner',
        description: 'Marina or Creek cruise with buffet dining.',
        category: 'Experience',
        nights: 0,
      },
      {
        id: 'global-village',
        title: 'Global Village / Miracle Garden',
        description: 'Seasonal pavilions and floral displays.',
        category: 'Family',
        nights: 0,
      },
    ],
  },
  singapore: {
    label: 'Singapore',
    tagline: 'Clean, compact, and great for first international trips',
    places: [
      {
        id: 'marina-bay',
        title: 'Marina Bay & Gardens by the Bay',
        description: 'Supertree Grove, light show, and skyline walks.',
        category: 'Sightseeing',
        nights: 2,
      },
      {
        id: 'sentosa',
        title: 'Sentosa Island',
        description: 'Beaches, cable car, and family attractions.',
        category: 'Family',
        nights: 1,
      },
      {
        id: 'chinatown',
        title: 'Chinatown & Hawker food trail',
        description: 'Heritage streets and Michelin hawker stalls.',
        category: 'Food',
        nights: 0,
      },
      {
        id: 'universal',
        title: 'Universal Studios Singapore',
        description: 'Full-day theme park on Sentosa.',
        category: 'Family',
        nights: 0,
      },
      {
        id: 'night-safari',
        title: 'Night Safari / Zoo',
        description: 'Evening wildlife tram and riverside park.',
        category: 'Nature',
        nights: 0,
      },
      {
        id: 'orchard',
        title: 'Orchard & shopping',
        description: 'Malls, electronics, and tax-free finds.',
        category: 'City',
        nights: 1,
      },
    ],
  },
  thailand: {
    label: 'Thailand',
    tagline: 'Islands, temples, and street food',
    places: [
      {
        id: 'bangkok',
        title: 'Bangkok city & temples',
        description: 'Grand Palace, Wat Arun, Chao Phraya river, and night markets.',
        category: 'Culture',
        nights: 2,
      },
      {
        id: 'pattaya',
        title: 'Pattaya & Coral Island',
        description: 'Beachfront stays, water sports, and island day trips.',
        category: 'Beach',
        nights: 2,
      },
      {
        id: 'phuket',
        title: 'Phuket & Phi Phi',
        description: 'Patong or Kata beaches, speedboat to Maya Bay.',
        category: 'Beach',
        nights: 3,
      },
      {
        id: 'krabi',
        title: 'Krabi & Railay',
        description: 'Four Islands tour, kayaking, and limestone cliffs.',
        category: 'Adventure',
        nights: 2,
      },
      {
        id: 'chiang-mai',
        title: 'Chiang Mai & old town',
        description: 'Temples, night bazaar, and gentle mountain day trips.',
        category: 'Culture',
        nights: 2,
      },
      {
        id: 'ayutthaya',
        title: 'Ayutthaya historical park',
        description: 'UNESCO ruins — easy day trip from Bangkok.',
        category: 'Sightseeing',
        nights: 0,
      },
      {
        id: 'floating',
        title: 'Floating market experience',
        description: 'Damnoen Saduak or Amphawa with long-tail boat ride.',
        category: 'Experience',
        nights: 0,
      },
      {
        id: 'thai-food',
        title: 'Street food & cooking class',
        description: 'Pad Thai, mango sticky rice, or half-day Thai cooking.',
        category: 'Food',
        nights: 0,
      },
      {
        id: 'thai-spa',
        title: 'Thai massage & wellness',
        description: 'Spa rituals between busy sightseeing days.',
        category: 'Relaxation',
        nights: 0,
      },
      {
        id: 'james-bond',
        title: 'James Bond Island / Phang Nga Bay',
        description: 'Kayaking through caves — popular from Phuket or Krabi.',
        category: 'Adventure',
        nights: 0,
      },
    ],
  },
  maldives: {
    label: 'Maldives',
    tagline: 'Overwater villas and reef snorkeling',
    places: [
      {
        id: 'resort-stay',
        title: 'Resort island stay',
        description: 'All-inclusive bungalow with lagoon access.',
        category: 'Beach',
        nights: 4,
      },
      {
        id: 'snorkel',
        title: 'House reef snorkeling',
        description: 'Turtles, reef fish, and guided snorkel trips.',
        category: 'Adventure',
        nights: 0,
      },
      {
        id: 'sunset-cruise',
        title: 'Sunset dolphin cruise',
        description: 'Private or shared dhoni at golden hour.',
        category: 'Experience',
        nights: 0,
      },
      {
        id: 'male',
        title: 'Malé city & local island',
        description: 'Short culture stop before or after resort.',
        category: 'Culture',
        nights: 1,
      },
    ],
  },
  goa: {
    label: 'Goa',
    tagline: 'Beaches, Portuguese heritage, and seafood',
    places: [
      {
        id: 'north-goa',
        title: 'North Goa beaches',
        description: 'Baga, Calangute, and fort viewpoints.',
        category: 'Beach',
        nights: 2,
      },
      {
        id: 'south-goa',
        title: 'South Goa relaxed coast',
        description: 'Quieter sands and boutique stays.',
        category: 'Beach',
        nights: 2,
      },
      {
        id: 'old-goa',
        title: 'Old Goa churches',
        description: 'UNESCO basilicas and heritage walks.',
        category: 'Culture',
        nights: 0,
      },
      {
        id: 'cruise',
        title: 'Mandovi river cruise',
        description: 'Evening cruise with music and dinner.',
        category: 'Experience',
        nights: 0,
      },
    ],
  },
  kerala: {
    label: 'Kerala',
    tagline: 'Backwaters, hills, and Ayurveda',
    places: [
      {
        id: 'alleppey',
        title: 'Alleppey houseboat',
        description: 'Overnight backwater cruise with Kerala meals.',
        category: 'Experience',
        nights: 1,
      },
      {
        id: 'munnar',
        title: 'Munnar tea hills',
        description: 'Plantations, viewpoints, and cool climate.',
        category: 'Nature',
        nights: 2,
      },
      {
        id: 'kochi',
        title: 'Fort Kochi',
        description: 'Chinese nets, spice markets, and cafés.',
        category: 'Culture',
        nights: 1,
      },
      {
        id: 'ayurveda',
        title: 'Ayurveda & spa',
        description: 'Rejuvenation therapies and wellness resorts.',
        category: 'Relaxation',
        nights: 1,
      },
    ],
  },
  europe: {
    label: 'Europe',
    tagline: 'Multi-city classics — customize your route',
    places: [
      {
        id: 'paris',
        title: 'Paris highlights',
        description: 'Eiffel Tower, Louvre, and Seine evenings.',
        category: 'City',
        nights: 3,
      },
      {
        id: 'swiss',
        title: 'Swiss Alps',
        description: 'Interlaken, Jungfrau, or Lucerne lake views.',
        category: 'Nature',
        nights: 2,
      },
      {
        id: 'italy',
        title: 'Rome / Venice / Florence',
        description: 'Pick one or two cities for art and food.',
        category: 'Culture',
        nights: 3,
      },
      {
        id: 'amsterdam',
        title: 'Amsterdam & canals',
        description: 'Museum quarter and day trips.',
        category: 'City',
        nights: 2,
      },
    ],
  },
}

/** Typing a city or nickname still opens the right country planner */
export const plannerDestinationAliases = {
  thai: 'thailand',
  bangkok: 'thailand',
  pattaya: 'thailand',
  phuket: 'thailand',
  krabi: 'thailand',
  'chiang-mai': 'thailand',
  chiangmai: 'thailand',
  'phi-phi': 'thailand',
  bali: 'bali',
  ubud: 'bali',
  seminyak: 'bali',
  uae: 'dubai',
  'abu-dhabi': 'dubai',
  sg: 'singapore',
  singapura: 'singapore',
  maldive: 'maldives',
  kochi: 'kerala',
  munnar: 'kerala',
  alleppey: 'kerala',
  paris: 'europe',
  switzerland: 'europe',
  swiss: 'europe',
}

export function normalizePlannerKey(destination) {
  return destination.trim().toLowerCase().replace(/\s+/g, '-')
}

export function findPlannerDestination(destination) {
  const raw = destination.trim()
  if (!raw) return null
  const key = normalizePlannerKey(raw)
  if (tripPlannerDestinations[key]) return tripPlannerDestinations[key]

  const aliasKey = plannerDestinationAliases[key]
  if (aliasKey && tripPlannerDestinations[aliasKey]) {
    return tripPlannerDestinations[aliasKey]
  }

  const lower = raw.toLowerCase()
  const byLabel = Object.values(tripPlannerDestinations).find(
    (d) => d.label.toLowerCase() === lower,
  )
  if (byLabel) return byLabel

  return (
    Object.values(tripPlannerDestinations).find((d) =>
      d.label.toLowerCase().includes(lower),
    ) || null
  )
}

const plannerSearchTerms = [
  'Bangkok',
  'Pattaya',
  'Phuket',
  'Krabi',
  'Chiang Mai',
  'Phi Phi',
  'Ubud',
  'Seminyak',
  'Abu Dhabi',
  'Kochi',
  'Munnar',
  'Alleppey',
]

export function listPlannerSearchTerms() {
  return plannerSearchTerms
}

export function listPlannerDestinationLabels() {
  return Object.values(tripPlannerDestinations).map((d) => d.label)
}