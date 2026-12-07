import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { DestinationSuggestInput } from '../components/DestinationSuggestInput'
import { QuoteSteps } from '../components/QuoteSteps'
import { SectionTitle } from '../components/SectionTitle'
import { contactInfo } from '../data/aboutContact'
import { allDestinationSuggestions } from '../data/destinationNames'
import { departCities, SITE } from '../data/homeContent'
import { usePageMeta } from '../utils/usePageMeta'
import {
  BUDGET_BANDS,
  TRIP_TYPES,
  budgetLabel,
  clearQuoteDraft,
  loadQuoteDraft,
  readQuotePrefill,
  saveQuoteDraft,
  tripTypeLabel,
} from '../utils/quote'

const EMPTY_CITY = { city: '', nights: '3' }
function buildWhatsAppMessage(form) {
  const cities = form.stops
    .filter((s) => s.city.trim())
    .map((s, i) => `${i + 1}. ${s.city.trim()} (${s.nights} night${s.nights === '1' ? '' : 's'})`)
    .join('\n')

  return [
    'Roam & Home Holidays — Custom trip request',
    '',
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Phone: ${form.phone}`,
    '',
    `Trip type: ${tripTypeLabel(form.tripType)}`,
    form.budget ? `Budget (per person): ${budgetLabel(form.budget)}` : '',
    '',
    'Destinations (visit order):',
    cities || '(not specified)',
    '',
    `Leaving from: ${form.leavingFrom}`,
    `Travel date: ${form.leavingOn}`,
    `Travelers: ${form.travelers}`,
    form.children ? `Children: ${form.children}` : '',
    `Preferred star rating: ${form.starRating}`,
    `Airport transfers: ${form.transfers ? 'Yes' : 'No'}`,
    form.notes ? `\nNotes:\n${form.notes}` : '',
    '',
    'Sent from roamandhome website quote form',
  ]
    .filter(Boolean)
    .join('\n')
}

export function CreateQuote() {
  const [searchParams] = useSearchParams()
  const location = useLocation()
  const navigate = useNavigate()
  const [stops, setStops] = useState([{ ...EMPTY_CITY }])
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    leavingFrom: 'Bangalore',
    leavingOn: '',
    travelers: '2',
    children: '',
    starRating: '4',
    transfers: true,
    tripType: 'family',
    budget: '',
    notes: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [draftBanner, setDraftBanner] = useState(false)
  const hydrated = useRef(false)
  const saveTimer = useRef(null)

  const prefillKey = useMemo(() => searchParams.toString(), [searchParams])

  usePageMeta({
    title: 'Create Your Quote - Roam & Home Holidays',
    description:
      'Tell us your destinations, dates, and group size — we reply with a personalised holiday proposal.',
    path: '/package/create-custom-trip',
  })

  useEffect(() => {
    if (hydrated.current) return
    hydrated.current = true

    if (location.state?.fromPlanner) {
      const planner = location.state
      if (planner.stops?.length) setStops(planner.stops)
      setForm((f) => ({
        ...f,
        ...(planner.tripType ? { tripType: planner.tripType } : {}),
        ...(planner.notes ? { notes: planner.notes } : {}),
      }))
      navigate(
        { pathname: location.pathname, search: location.search },
        { replace: true, state: null },
      )
      return
    }

    const prefill = readQuotePrefill(searchParams)
    if (prefill.stops) {
      setStops(prefill.stops)
      if (prefill.notes) {
        setForm((f) => ({ ...f, notes: prefill.notes }))
      }
      return
    }

    const draft = loadQuoteDraft()
    if (draft?.form && draft?.stops) {
      setForm((f) => ({ ...f, ...draft.form }))
      setStops(draft.stops)
      setDraftBanner(true)
    }
  }, [
    location.pathname,
    location.search,
    location.state,
    navigate,
    prefillKey,
    searchParams,
  ])

  useEffect(() => {
    if (!form.leavingOn) {
      const d = new Date()
      d.setMonth(d.getMonth() + 2)
      setForm((f) => ({
        ...f,
        leavingOn: d.toISOString().slice(0, 10),
      }))
    }
  }, [form.leavingOn])

  useEffect(() => {
    if (!hydrated.current) return undefined
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => {
      saveQuoteDraft({ form, stops })
    }, 400)
    return () => {
      if (saveTimer.current) window.clearTimeout(saveTimer.current)
    }
  }, [form, stops])

  const updateStop = (index, key, value) => {
    setStops((rows) =>
      rows.map((row, i) => (i === index ? { ...row, [key]: value } : row)),
    )
  }

  const addStop = () => setStops((rows) => [...rows, { ...EMPTY_CITY }])

  const removeStop = (index) => {
    setStops((rows) => (rows.length > 1 ? rows.filter((_, i) => i !== index) : rows))
  }

  const discardDraft = () => {
    clearQuoteDraft()
    setDraftBanner(false)
    setStops([{ ...EMPTY_CITY }])
    setForm({
      name: '',
      email: '',
      phone: '',
      leavingFrom: 'Bangalore',
      leavingOn: '',
      travelers: '2',
      children: '',
      starRating: '4',
      transfers: true,
      tripType: 'family',
      budget: '',
      notes: '',
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const hasCity = stops.some((s) => s.city.trim())
    if (!hasCity) return

    const text = encodeURIComponent(buildWhatsAppMessage({ ...form, stops }))
    const phone = SITE.whatsappPhone
    window.open(
      `https://api.whatsapp.com/send?phone=${phone}&text=${text}`,
      '_blank',
      'noopener,noreferrer',
    )
    clearQuoteDraft()
    setDraftBanner(false)
    setSubmitted(true)
  }

  return (
    <section className="section static-page quote-page" id="quote">
      <div className="container quote-page__top">
        <div className="quote-page__header">
          <SectionTitle
            title="Create Your Quote"
            subtitle="Tell us where you want to go — we’ll reply with a personalised proposal, usually within 24 hours."
          />
        </div>
        <QuoteSteps />
      </div>

      <div className="container quote-page__planner-link">
        <p>
          Want place ideas first?{' '}
          <Link to={SITE.plannerPath}>Try the trip planner</Link> — pick Bali,
          Dubai, and more, then send for a quote.
        </p>
      </div>

      {draftBanner ? (
        <div className="container">
          <p className="quote-draft-banner" role="status">
            Your last quote draft was restored.{' '}
            <button type="button" className="quote-draft-banner__clear" onClick={discardDraft}>
              Start fresh
            </button>
          </p>
        </div>
      ) : null}

      <form className="container quote-form" onSubmit={handleSubmit}>
        <fieldset className="quote-form__block">
          <legend>Destinations</legend>
          <p className="quote-form__hint">
            Pick from suggestions or type your cities in visit order.
          </p>
          {stops.map((stop, index) => (
            <div key={index} className="quote-form__row quote-form__city-row">
              <div className="form-field form-field--city">
                <label htmlFor={`city-${index}`}>City {index + 1}</label>
                <DestinationSuggestInput
                  id={`city-${index}`}
                  placeholder="e.g. Dubai, Singapore, Bali"
                  value={stop.city}
                  onChange={(next) => updateStop(index, 'city', next)}
                  options={allDestinationSuggestions}
                  required={index === 0}
                />
              </div>
              <div className="form-field form-field--narrow">
                <label htmlFor={`nights-${index}`}>Nights</label>
                <select
                  id={`nights-${index}`}
                  value={stop.nights}
                  onChange={(e) => updateStop(index, 'nights', e.target.value)}
                >
                  {Array.from({ length: 14 }, (_, i) => {
                    const n = String(i + 1)
                    return (
                      <option key={n} value={n}>
                        {n} {n === '1' ? 'night' : 'nights'}
                      </option>
                    )
                  })}
                </select>
              </div>
              {stops.length > 1 ? (
                <button
                  type="button"
                  className="quote-form__remove"
                  onClick={() => removeStop(index)}
                  aria-label={`Remove city ${index + 1}`}
                >
                  ×
                </button>
              ) : null}
            </div>
          ))}
          <button type="button" className="quote-form__add" onClick={addStop}>
            + Add another city
          </button>
        </fieldset>

        <fieldset className="quote-form__block">
          <legend>Trip details</legend>
          <div className="quote-form__grid">
            <div className="form-field">
              <label htmlFor="tripType">Trip type</label>
              <select
                id="tripType"
                value={form.tripType}
                onChange={(e) =>
                  setForm((f) => ({ ...f, tripType: e.target.value }))
                }
              >
                {TRIP_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="budget">Budget (per person)</label>
              <select
                id="budget"
                value={form.budget}
                onChange={(e) =>
                  setForm((f) => ({ ...f, budget: e.target.value }))
                }
              >
                {BUDGET_BANDS.map((b) => (
                  <option key={b.value || 'any'} value={b.value}>
                    {b.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="leavingFrom">Leaving from</label>
              <select
                id="leavingFrom"
                value={form.leavingFrom}
                onChange={(e) =>
                  setForm((f) => ({ ...f, leavingFrom: e.target.value }))
                }
              >
                {departCities
                  .filter((c) => c.value !== '0' && c.value !== '-2')
                  .map((c) => (
                    <option key={c.value} value={c.label}>
                      {c.label}
                    </option>
                  ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="leavingOn">Leaving on</label>
              <input
                id="leavingOn"
                type="date"
                required
                value={form.leavingOn}
                onChange={(e) =>
                  setForm((f) => ({ ...f, leavingOn: e.target.value }))
                }
              />
            </div>
            <div className="form-field">
              <label htmlFor="travelers">Adults</label>
              <input
                id="travelers"
                type="number"
                min={1}
                max={99}
                required
                value={form.travelers}
                onChange={(e) =>
                  setForm((f) => ({ ...f, travelers: e.target.value }))
                }
              />
            </div>
            <div className="form-field">
              <label htmlFor="children">Children (optional)</label>
              <input
                id="children"
                type="text"
                placeholder="e.g. 2 kids (ages 6, 9)"
                value={form.children}
                onChange={(e) =>
                  setForm((f) => ({ ...f, children: e.target.value }))
                }
              />
            </div>
            <div className="form-field">
              <label htmlFor="starRating">Star rating</label>
              <select
                id="starRating"
                value={form.starRating}
                onChange={(e) =>
                  setForm((f) => ({ ...f, starRating: e.target.value }))
                }
              >
                <option value="5">5 Star</option>
                <option value="4">4 Star</option>
                <option value="3">3 Star</option>
              </select>
            </div>
          </div>
          <label className="policy-text quote-form__check">
            <input
              type="checkbox"
              checked={form.transfers}
              onChange={(e) =>
                setForm((f) => ({ ...f, transfers: e.target.checked }))
              }
            />
            <span>Include airport / hotel transfers</span>
          </label>
        </fieldset>

        <fieldset className="quote-form__block">
          <legend>Your contact details</legend>
          <div className="quote-form__grid">
            <div className="form-field">
              <label htmlFor="quoteName">Full name</label>
              <input
                id="quoteName"
                required
                autoComplete="name"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
              />
            </div>
            <div className="form-field">
              <label htmlFor="quoteEmail">Email</label>
              <input
                id="quoteEmail"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
              />
            </div>
            <div className="form-field">
              <label htmlFor="quotePhone">Phone / WhatsApp</label>
              <input
                id="quotePhone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="+91 …"
                value={form.phone}
                onChange={(e) =>
                  setForm((f) => ({ ...f, phone: e.target.value }))
                }
              />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="quoteNotes">Anything else we should know?</label>
            <textarea
              id="quoteNotes"
              rows={4}
              value={form.notes}
              onChange={(e) =>
                setForm((f) => ({ ...f, notes: e.target.value }))
              }
              placeholder="Honeymoon, celebrations, flight preferences…"
            />
          </div>
        </fieldset>

        <div className="quote-form__actions">
          <button type="submit" className="btn btn--primary btn--lg">
            Send quote request on WhatsApp
          </button>
          <p className="quote-form__alt">
            Prefer email?{' '}
            <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a> or{' '}
            <Link to="/tours/contactus">contact form</Link>.
          </p>
          {submitted ? (
            <p className="quote-form__success">
              WhatsApp should open with your trip details. Our team will follow up
              shortly.
            </p>
          ) : null}
        </div>
      </form>
    </section>
  )
}