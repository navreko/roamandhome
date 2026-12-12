import { SITE } from '../data/homeContent'

const DRAFT_KEY = 'rhh-quote-draft'

export const TRIP_TYPES = [
  { value: 'family', label: 'Family holiday' },
  { value: 'honeymoon', label: 'Honeymoon / couple' },
  { value: 'friends', label: 'Friends / group' },
  { value: 'corporate', label: 'Corporate / team' },
  { value: 'solo', label: 'Solo traveller' },
]

export const BUDGET_BANDS = [
  { value: '', label: 'Not sure yet' },
  { value: 'under-50k', label: 'Under ₹50,000 pp' },
  { value: '50k-1l', label: '₹50,000 – ₹1 lakh pp' },
  { value: '1l-2l', label: '₹1 – ₹2 lakh pp' },
  { value: '2l-plus', label: 'Above ₹2 lakh pp' },
]

export function budgetLabel(value) {
  return BUDGET_BANDS.find((b) => b.value === value)?.label || value
}

export function tripTypeLabel(value) {
  return TRIP_TYPES.find((t) => t.value === value)?.label || value
}

export function parseNightsFromPackage(nightsStr) {
  if (!nightsStr) return '3'
  const match = nightsStr.match(/(\d+)\s*N/i)
  return match ? match[1] : '3'
}

export function guessDestinationFromPackage(title, nights) {
  if (nights) {
    const first = nights.split(',')[0].trim()
    const city = first.replace(/\s+\d+\s*N/i, '').trim()
    if (city) return city
  }
  if (!title) return ''
  const cleaned = title.replace(/\.\.\.$/, '').trim()
  const part = cleaned.split(/[-–|]/)[0]?.trim()
  return part || cleaned
}

function stripHtml(html) {
  if (!html) return ''
  return html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()
}

export function buildQuoteUrlFromPackage({ title, nights, price }) {
  return buildQuoteUrl({
    destination: guessDestinationFromPackage(title, nights),
    nights: parseNightsFromPackage(nights),
    packageName: title,
    packagePrice: price,
  })
}

export function buildQuoteUrlFromFlightDeal(deal) {
  return buildQuoteUrl({
    destination: guessDestinationFromPackage(deal.nm, deal.itin),
    nights: parseNightsFromPackage(deal.itin),
    packageName: deal.nm,
    packagePrice: stripHtml(deal.prcD),
  })
}

export function buildQuoteUrl({ destination, nights, packageName, packagePrice } = {}) {
  const params = new URLSearchParams()
  if (destination) params.set('destination', destination)
  if (nights) params.set('nights', String(nights))
  if (packageName) params.set('package', packageName)
  if (packagePrice) params.set('price', packagePrice)
  const q = params.toString()
  return q ? `${SITE.quotePath}?${q}` : SITE.quotePath
}

export function readQuotePrefill(searchParams) {
  const destination = searchParams.get('destination') || ''
  const nights = searchParams.get('nights') || '3'
  const packageName = searchParams.get('package') || ''
  const packagePrice = searchParams.get('price') || ''
  let notes = ''
  if (packageName) {
    notes = `Interested in package: ${packageName}`
    if (packagePrice) notes += ` (starting from ${packagePrice} per person)`
  }
  return {
    stops: destination
      ? [{ city: destination, nights: nights || '3' }]
      : null,
    notes,
  }
}

export function loadQuoteDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function saveQuoteDraft(payload) {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(payload))
  } catch {
    /* storage full or private mode */
  }
}

export function clearQuoteDraft() {
  try {
    localStorage.removeItem(DRAFT_KEY)
  } catch {
    /* ignore */
  }
}