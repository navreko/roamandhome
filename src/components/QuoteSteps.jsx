export function QuoteSteps() {
  const steps = [
    {
      title: 'Send your trip details',
      text: 'Share destinations, dates, and group size on WhatsApp in one tap.',
    },
    {
      title: 'We design your itinerary',
      text: 'Our Bangalore team matches hotels, flights, and experiences to your budget.',
    },
    {
      title: 'Proposal within 24–48 hours',
      text: 'You get a clear quote on WhatsApp or email — no obligation to book.',
    },
  ]

  return (
    <div className="quote-steps" aria-label="How quoting works">
      <p className="quote-steps__eyebrow">How it works</p>
      <ol className="quote-steps__list">
        {steps.map((step, i) => (
          <li key={step.title} className="quote-steps__item">
            <span className="quote-steps__num" aria-hidden>
              {i + 1}
            </span>
            <div>
              <strong>{step.title}</strong>
              <p>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="quote-steps__trust">
        <span>WhatsApp-first support</span>
        <span aria-hidden> · </span>
        <span>Family &amp; group specialists</span>
        <span aria-hidden> · </span>
        <span>Based in Bangalore</span>
      </p>
    </div>
  )
}