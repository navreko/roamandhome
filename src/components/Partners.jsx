import { SectionTitle } from './SectionTitle'

export function Partners({ logos }) {
  return (
    <section className="section partners">
      <div className="container">
        <SectionTitle
          eyebrow="Our partners"
          title="In Association With"
          subtitle="Trusted by global travel bodies and industry partners."
        />
        <ul className="partners__logos">
          {logos.map((src) => (
            <li key={src}>
              <img src={src} alt="" loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}