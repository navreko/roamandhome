import { useLocation, useNavigate } from 'react-router-dom'
import { scrollToSection } from '../utils/scrollToSection'

export function SectionNavLink({
  sectionId,
  to,
  children,
  onNavigate,
  className,
}) {
  const navigate = useNavigate()
  const location = useLocation()

  if (to) {
    const handleRouteClick = (e) => {
      e.preventDefault()
      onNavigate?.()

      if (location.pathname === to) {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
        return
      }

      navigate(to)
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }

    return (
      <a href={to} className={className} onClick={handleRouteClick}>
        {children}
      </a>
    )
  }

  const handleSectionClick = (e) => {
    e.preventDefault()
    onNavigate?.()

    if (location.pathname === '/') {
      scrollToSection(sectionId)
      return
    }

    navigate('/', { state: { scrollTo: sectionId } })
  }

  return (
    <a href={`/#${sectionId}`} className={className} onClick={handleSectionClick}>
      {children}
    </a>
  )
}