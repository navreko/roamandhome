import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { SITE } from '../data/homeContent'

export function MobileQuoteBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 899px)')
    const onScroll = () => {
      if (!mq.matches) {
        setVisible(false)
        return
      }
      setVisible(window.scrollY > 420)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    mq.addEventListener('change', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      mq.removeEventListener('change', onScroll)
    }
  }, [])

  if (!visible) return null

  return (
    <div className="mobile-quote-bar" role="region" aria-label="Quick actions">
      <Link to={SITE.quotePath} className="btn btn--primary btn--block">
        Get a quote
      </Link>
      <a
        href={SITE.whatsappUrl}
        className="btn btn--header btn--block"
        target="_blank"
        rel="noopener noreferrer"
      >
        WhatsApp
      </a>
    </div>
  )
}