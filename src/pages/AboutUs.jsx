import { aboutFeatures } from '../data/aboutContact'
import { usePageMeta } from '../utils/usePageMeta'

export function AboutUs() {
  usePageMeta({
    title: 'About Us - Roam & Home Holidays',
    description:
      'Why travel with Roam & Home Holidays — tailored group tours, quality service, and great prices from Bangalore.',
    path: '/tours/aboutus',
  })

  return (
    <section className="section static-page" id="about">
      <div className="container static-page__narrow">
        <div className="static-page__intro">
          <h2>Why Tour With Us</h2>
          <p>
            Roam &amp; Home Holidays designs comfortable, curated getaways for
            families and groups across India, the Gulf, Southeast Asia, and
            beyond. From flight-inclusive bundles to Dubai day experiences, we
            match you with the right hotels, transfers, and hosts — without
            compromising on ease.
          </p>
        </div>
        <div className="feature-grid">
          {aboutFeatures.map((item) => (
            <div key={item.title} className="feature-card">
              <div
                className="feature-card__icon"
                style={{
                  WebkitMask: `url('${item.icon}') no-repeat center`,
                  mask: `url('${item.icon}') no-repeat center`,
                  WebkitMaskSize: 'contain',
                  maskSize: 'contain',
                }}
                aria-hidden
              />
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}