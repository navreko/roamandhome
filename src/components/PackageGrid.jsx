import { SectionTitle } from './SectionTitle'
import { TravelCard } from './TravelCard'

export function PackageGrid({
  title,
  subtitle,
  packages,
  showNights = true,
  tallContent = false,
  variant = 'default',
  id,
  eyebrow,
  emptyMessage,
}) {
  return (
    <section
      className={`section products-gallery section--${variant}`}
      id={id}
    >
      <div className="container">
        <SectionTitle title={title} subtitle={subtitle} eyebrow={eyebrow} />
        {packages.length === 0 && emptyMessage ? (
          <p className="section-empty">{emptyMessage}</p>
        ) : null}
        {packages.length > 0 ? (
          <div className="package-grid">
            {packages.map((pkg) => (
              <TravelCard
                key={`${pkg.title}-${pkg.price}`}
                {...pkg}
                featured={Boolean(pkg.featured)}
                showNights={showNights}
                tallContent={tallContent}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}