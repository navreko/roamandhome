import { useCallback } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useSearch } from '../context/SearchContext'
import { BrandLogo } from './BrandLogo'
import { SectionNavLink } from './SectionNavLink'
import { SITE } from '../data/homeContent'

const navLinks = [
  { label: 'Destinations', sectionId: 'destinations' },
  { label: 'Packages', sectionId: 'packages' },
  { label: 'Plan trip', to: '/package/plan-your-trip' },
  { label: 'About Us', to: '/tours/aboutus' },
  { label: 'Contact Us', to: '/tours/contactus' },
]

export function Header({
  menuOpen,
  searchOpen,
  scrolled,
  onToggleMenu,
  onToggleSearch,
  onCloseNav,
}) {
  const { query, setQuery } = useSearch()
  const navigate = useNavigate()
  const location = useLocation()

  const runSearch = useCallback(
    (term) => {
      const q = term.trim()
      setQuery(q)
      onCloseNav()

      if (location.pathname !== '/') {
        navigate('/', { state: { scrollTo: 'destinations' } })
        return
      }

      document.getElementById('destinations')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    },
    [location.pathname, navigate, onCloseNav, setQuery],
  )

  const onSearchSubmit = (e) => {
    e.preventDefault()
    runSearch(query)
  }

  return (
    <header
      className={`mega-nav${menuOpen ? ' is-open' : ''}${scrolled ? ' is-scrolled' : ''}`}
    >
      <div className="mega-nav__bar">
        <div className="mega-nav__container">
          <BrandLogo layout="header" onClick={onCloseNav} />

          <nav className="mega-nav__desktop" aria-label="Primary">
            {navLinks.map((link) =>
              link.sectionId ? (
                <SectionNavLink
                  key={link.sectionId}
                  sectionId={link.sectionId}
                  className="mega-nav__link"
                  onNavigate={onCloseNav}
                >
                  {link.label}
                </SectionNavLink>
              ) : (
                <SectionNavLink
                  key={link.to}
                  to={link.to}
                  className="mega-nav__link"
                  onNavigate={onCloseNav}
                >
                  {link.label}
                </SectionNavLink>
              ),
            )}
          </nav>

          <div className="mega-nav__actions">
            <Link to={SITE.quotePath} className="btn btn--header">
              Get a quote
            </Link>
            <div className="mega-nav__icon-btns">
              <button
                type="button"
                className="mega-nav__icon-btn"
                aria-label="Toggle search"
                onClick={onToggleSearch}
              >
                <IconSearch open={searchOpen} />
              </button>
              <button
                type="button"
                className="mega-nav__icon-btn mega-nav__icon-btn--menu"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                aria-controls="mega-nav-navigation"
                onClick={onToggleMenu}
              >
                {menuOpen ? <IconClose /> : <IconMenu />}
              </button>
            </div>
          </div>

          <div
            className={`mega-nav__search${searchOpen ? ' is-visible' : ''}`}
            id="mega-nav-search"
            hidden={!searchOpen}
          >
            <form
              className="mega-nav__search-inner container"
              role="search"
              onSubmit={onSearchSubmit}
            >
              <input
                className="form-control"
                type="search"
                name="megasite-search"
                placeholder="Search destinations, Dubai tours, Thailand…"
                aria-label="Search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </form>
          </div>
        </div>
      </div>

      {menuOpen ? (
        <button
          type="button"
          className="mega-nav__backdrop"
          aria-label="Close menu"
          onClick={onCloseNav}
        />
      ) : null}

      <nav
        className="mega-nav__nav"
        id="mega-nav-navigation"
        aria-label="Mobile"
        aria-hidden={!menuOpen}
      >
        <div className="mega-nav__nav-inner">
          <ul className="mega-nav__items">
            <li className="mega-nav__label">Explore</li>
            {navLinks.map((link) => (
              <li
                key={link.sectionId || link.to}
                className="mega-nav__item"
              >
                {link.sectionId ? (
                  <SectionNavLink
                    sectionId={link.sectionId}
                    className="mega-nav__control"
                    onNavigate={onCloseNav}
                  >
                    {link.label}
                  </SectionNavLink>
                ) : (
                  <SectionNavLink
                    to={link.to}
                    className="mega-nav__control"
                    onNavigate={onCloseNav}
                  >
                    {link.label}
                  </SectionNavLink>
                )}
              </li>
            ))}
            <li className="mega-nav__item mega-nav__item--cta">
              <Link
                to={SITE.quotePath}
                className="btn btn--primary btn--block"
                onClick={onCloseNav}
              >
                Create your quote
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}

function IconMenu() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M4 7h16" />
        <path d="M4 12h16" />
        <path d="M4 17h16" />
      </g>
    </svg>
  )
}

function IconClose() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        d="M6 6l12 12M18 6L6 18"
      />
    </svg>
  )
}

function IconSearch({ open }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        {open ? <path d="M6 6l12 12M18 6L6 18" /> : null}
        <circle cx="10.5" cy="10.5" r="6.5" />
        {!open ? <path d="M15.5 15.5L20 20" /> : null}
      </g>
    </svg>
  )
}