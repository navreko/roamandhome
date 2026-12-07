import { Link } from 'react-router-dom'

export function CookieBanner({ onAccept }) {
  return (
    <div className="cookie-banner" role="dialog" aria-labelledby="cookie-title">
      <div className="cookie-banner__inner container">
        <div>
          <h3 id="cookie-title">We use cookies</h3>
          <p>
            Cookies help us deliver the best experience on our website. By using
            our website, you agree to the use of cookies.{' '}
            <Link to="/legal/privacy">How we use cookies</Link>
          </p>
        </div>
        <button type="button" className="cookie-banner__accept" onClick={onAccept}>
          ACCEPT
        </button>
      </div>
    </div>
  )
}