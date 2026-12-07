export function SectionTitle({
  title,
  subtitle,
  align = 'center',
  light = false,
  eyebrow = 'Curated journeys',
}) {
  return (
    <div
      className={`section-title section-title--${align}${light ? ' section-title--light' : ''}`}
    >
      {eyebrow ? (
        <span className="section-title__eyebrow">{eyebrow}</span>
      ) : null}
      <h2>{title}</h2>
      {subtitle ? <p>{subtitle}</p> : null}
    </div>
  )
}