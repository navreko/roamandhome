import { Link, useLocation, useNavigate } from 'react-router-dom'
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
    return (
      <Link to={to} className={className} onClick={onNavigate}>
        {children}
      </Link>
    )
  }

  const handleClick = (e) => {
    e.preventDefault()
    onNavigate?.()

    if (location.pathname === '/') {
      scrollToSection(sectionId)
      return
    }

    navigate('/', { state: { scrollTo: sectionId } })
  }

  return (
    <a href={`/#${sectionId}`} className={className} onClick={handleClick}>
      {children}
    </a>
  )
}