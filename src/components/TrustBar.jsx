const items = [
  {
    label: 'Handpicked stays',
    detail: 'Comfort-first itineraries worldwide',
  },
  {
    label: 'Expert planners',
    detail: 'Personal quotes in 24 hours',
  },
  {
    label: 'Best value',
    detail: 'Transparent per-person pricing',
  },
  {
    label: 'Always reachable',
    detail: 'WhatsApp & phone support',
  },
]

export function TrustBar() {
  return (
    <section className="trust-bar" aria-label="Why travellers choose us">
      <div className="container trust-bar__grid">
        {items.map((item) => (
          <div key={item.label} className="trust-bar__item">
            <span className="trust-bar__dot" aria-hidden />
            <div>
              <strong>{item.label}</strong>
              <span>{item.detail}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}