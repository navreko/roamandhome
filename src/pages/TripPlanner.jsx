import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { DestinationSuggestInput } from '../components/DestinationSuggestInput'
import { SectionTitle } from '../components/SectionTitle'
import { allDestinationSuggestions } from '../data/destinationNames'
import { SITE } from '../data/homeContent'
import { findPlannerDestination } from '../data/tripPlanner'
import { usePageMeta } from '../utils/usePageMeta'
import { buildQuoteUrl } from '../utils/quote'

export function TripPlanner() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [destinationInput, setDestinationInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const [selected, setSelected] = useState({})
  const [customPlaces, setCustomPlaces] = useState([])
  const [customPlaceInput, setCustomPlaceInput] = useState('')
  const [customPlaceNote, setCustomPlaceNote] = useState('')
  const [customNote, setCustomNote] = useState('')

  const planner = useMemo(
    () => findPlannerDestination(destinationInput),
    [destinationInput],
  )

  const selectedPlaces = useMemo(() => {
    const curated = planner?.places.filter((p) => selected[p.id]) ?? []
    return [...curated, ...customPlaces]
  }, [planner, selected, customPlaces])

  const destLabel = planner?.label || destinationInput.trim()

  usePageMeta({
    title: 'Plan your trip — Roam & Home Holidays',
    description:
      'Pick a destination, choose suggested places, and send your itinerary for a custom quotation.',
    path: '/package/plan-your-trip',
  })

  const togglePlace = (id) => {
    setSelected((prev) => {
      const next = { ...prev }
      if (next[id]) delete next[id]
      else next[id] = true
      return next
    })
  }

  const addCustomPlace = () => {
    const title = customPlaceInput.trim()
    if (!title) return
    setCustomPlaces((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}-${prev.length}`,
        title,
        description: customPlaceNote.trim() || 'Added by you',
        category: 'Your pick',
        nights: 0,
      },
    ])
    setCustomPlaceInput('')
    setCustomPlaceNote('')
  }

  const removeCustomPlace = (id) => {
    setCustomPlaces((prev) => prev.filter((p) => p.id !== id))
  }

  const goBack = () => {
    if (step === 3) {
      setStep(2)
      return
    }
    if (step === 2) {
      setStep(1)
      setSelected({})
      setCustomPlaces([])
      setThinking(false)
    }
  }

  const startSuggestions = () => {
    const trimmed = destinationInput.trim()
    if (!trimmed) return
    setThinking(true)
    setStep(2)
    setSelected({})
    setCustomPlaces([])
    window.setTimeout(() => setThinking(false), 900)
  }

  const goToQuote = () => {
    const lines = selectedPlaces.map(
      (p, i) =>
        `${i + 1}. ${p.title}${p.nights ? ` (~${p.nights}N)` : ' (day visit)'}`,
    )
    const notes = [
      `Trip planner picks for ${destLabel}:`,
      ...lines,
      customNote.trim() ? `Notes: ${customNote.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    const totalNights = selectedPlaces.reduce(
      (sum, p) => sum + (Number(p.nights) || 0),
      0,
    )

    navigate(buildQuoteUrl({ destination: destLabel, nights: totalNights || 5 }), {
      state: {
        fromPlanner: true,
        stops: [{ city: destLabel, nights: String(Math.min(14, totalNights || 5)) }],
        notes,
        tripType: 'family',
      },
    })
  }

  return (
    <section className="section trip-planner" id="trip-planner">
      <div className="container trip-planner__header">
        <p className="trip-planner__back">
          <Link to="/">← Home</Link>
          <span aria-hidden> · </span>
          <Link to={SITE.quotePath}>Classic quote form</Link>
        </p>
        <SectionTitle
          align="left"
          eyebrow="Smart trip ideas"
          title="Plan your itinerary"
          subtitle="Enter a destination, pick places you like, and we’ll turn it into a quotation request — no booking until you approve our proposal."
        />
        <ol className="trip-planner__steps" aria-label="Progress">
          <li className={step >= 1 ? 'is-active' : ''}>Destination</li>
          <li className={step >= 2 ? 'is-active' : ''}>Choose places</li>
          <li className={step >= 3 ? 'is-active' : ''}>Send for quote</li>
        </ol>
      </div>

      <div className="container trip-planner__body">
        {step === 1 ? (
          <div className="trip-planner__panel">
            <label htmlFor="planner-destination" className="trip-planner__label">
              Where do you want to go?
            </label>
            <div className="trip-planner__destination-row">
              <DestinationSuggestInput
                id="planner-destination"
                aria-label="Where do you want to go?"
                placeholder="e.g. Bali, Dubai, Singapore"
                value={destinationInput}
                onChange={setDestinationInput}
                options={allDestinationSuggestions}
                onEnter={(e) => {
                  e.preventDefault()
                  startSuggestions()
                }}
              />
              <button
                type="button"
                className="btn btn--primary trip-planner__dest-btn"
                onClick={startSuggestions}
                disabled={!destinationInput.trim()}
              >
                Suggest places
              </button>
            </div>
            <p className="trip-planner__hint">
              Type a country or city (e.g. Thailand, Pattaya, Bangkok). On the next
              step you’ll see our hand-picked highlights — not a live search — plus
              you can add any place we didn’t list.
            </p>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="trip-planner__panel">
            <button
              type="button"
              className="trip-planner__step-back"
              onClick={goBack}
            >
              ← Back to destination
            </button>

            {thinking ? (
              <p className="trip-planner__thinking" role="status">
                Curating ideas for {destinationInput.trim()}…
              </p>
            ) : null}

            {!thinking && planner ? (
              <>
                <div className="trip-planner__dest-head">
                  <h2>{planner.label}</h2>
                  <p>{planner.tagline}</p>
                </div>
                <p className="trip-planner__pick-hint">
                  {planner.places.length} curated ideas for {planner.label} — tap
                  to select, or add your own places below.
                </p>
                <div className="trip-planner__grid">
                  {planner.places.map((place) => {
                    const on = Boolean(selected[place.id])
                    return (
                      <button
                        type="button"
                        key={place.id}
                        className={`trip-planner__card${on ? ' is-selected' : ''}`}
                        onClick={() => togglePlace(place.id)}
                        aria-pressed={on}
                      >
                        <span className="trip-planner__card-cat">{place.category}</span>
                        <strong>{place.title}</strong>
                        <span>{place.description}</span>
                        {place.nights ? (
                          <em>~{place.nights} night{place.nights === 1 ? '' : 's'}</em>
                        ) : (
                          <em>Day experience</em>
                        )}
                      </button>
                    )
                  })}
                </div>
              </>
            ) : null}

            {!thinking && !planner ? (
              <div className="trip-planner__fallback">
                <p>
                  No ready-made list for <strong>{destinationInput.trim()}</strong>{' '}
                  yet — add the places you want below, then send for a quote.
                </p>
              </div>
            ) : null}

            {!thinking ? (
              <AddCustomPlaceBlock
                customPlaceInput={customPlaceInput}
                customPlaceNote={customPlaceNote}
                customPlaces={customPlaces}
                onInputChange={setCustomPlaceInput}
                onNoteChange={setCustomPlaceNote}
                onAdd={addCustomPlace}
                onRemove={removeCustomPlace}
              />
            ) : null}

            {!thinking ? (
              <div className="trip-planner__footer-actions">
                <button
                  type="button"
                  className="btn btn--header"
                  onClick={goBack}
                >
                  ← Back
                </button>
                <button
                  type="button"
                  className="btn btn--primary"
                  disabled={selectedPlaces.length === 0}
                  onClick={() => setStep(3)}
                >
                  Review ({selectedPlaces.length})
                </button>
              </div>
            ) : null}
          </div>
        ) : null}

        {step === 3 ? (
          <div className="trip-planner__panel">
            <button
              type="button"
              className="trip-planner__step-back"
              onClick={goBack}
            >
              ← Back to places
            </button>
            <h2 className="trip-planner__review-title">
              Your {destLabel} shortlist
            </h2>
            <ul className="trip-planner__review-list">
              {selectedPlaces.map((p) => (
                <li key={p.id}>
                  <strong>{p.title}</strong>
                  {p.category === 'Your pick' ? (
                    <span className="trip-planner__review-tag">Your pick</span>
                  ) : null}
                  <span>{p.description}</span>
                </li>
              ))}
            </ul>

            <AddCustomPlaceBlock
              compact
              customPlaceInput={customPlaceInput}
              customPlaceNote={customPlaceNote}
              customPlaces={customPlaces}
              onInputChange={setCustomPlaceInput}
              onNoteChange={setCustomPlaceNote}
              onAdd={addCustomPlace}
              onRemove={removeCustomPlace}
              showList={false}
            />

            <label htmlFor="planner-notes" className="trip-planner__label">
              Anything to add? (dates, hotel style, kids, budget…)
            </label>
            <textarea
              id="planner-notes"
              rows={3}
              className="trip-planner__notes"
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="Flexible dates in April, 4-star hotels, need connecting rooms…"
            />
            <div className="trip-planner__footer-actions">
              <button
                type="button"
                className="btn btn--header"
                onClick={goBack}
              >
                ← Back
              </button>
              <button
                type="button"
                className="btn btn--primary btn--lg"
                disabled={selectedPlaces.length === 0}
                onClick={goToQuote}
              >
                Continue to quotation
              </button>
            </div>
            <p className="trip-planner__hint">
              Next step: add your contact details and send the full request on
              WhatsApp.
            </p>
          </div>
        ) : null}
      </div>
    </section>
  )
}

function AddCustomPlaceBlock({
  compact = false,
  customPlaceInput,
  customPlaceNote,
  customPlaces,
  onInputChange,
  onNoteChange,
  onAdd,
  onRemove,
  showList = true,
}) {
  return (
    <div className={`trip-planner__add-custom${compact ? ' trip-planner__add-custom--compact' : ''}`}>
      <h3>{compact ? 'Add another place' : 'Add your own place'}</h3>
      <div className="trip-planner__add-row">
        <input
          type="text"
          placeholder="Place, activity, or hotel area"
          value={customPlaceInput}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              onAdd()
            }
          }}
          aria-label="Custom place name"
        />
        <button type="button" className="btn btn--primary" onClick={onAdd}>
          Add
        </button>
      </div>
      {!compact ? (
        <input
          type="text"
          className="trip-planner__add-note"
          placeholder="Optional note (e.g. must-see temple, kid-friendly)"
          value={customPlaceNote}
          onChange={(e) => onNoteChange(e.target.value)}
          aria-label="Note for custom place"
        />
      ) : null}
      {showList && customPlaces.length > 0 ? (
        <ul className="trip-planner__custom-list">
          {customPlaces.map((p) => (
            <li key={p.id}>
              <span>
                <strong>{p.title}</strong>
                {p.description && p.description !== 'Added by you' ? (
                  <small> — {p.description}</small>
                ) : null}
              </span>
              <button
                type="button"
                className="trip-planner__remove-custom"
                onClick={() => onRemove(p.id)}
                aria-label={`Remove ${p.title}`}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}