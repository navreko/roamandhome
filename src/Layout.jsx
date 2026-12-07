import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { CookieBanner } from './components/CookieBanner'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { MobileQuoteBar } from './components/MobileQuoteBar'
import { WhatsAppButton } from './components/WhatsAppButton'
import { ScrollToTop } from './components/ScrollToTop'
import { SearchProvider } from './context/SearchContext'

const COOKIE_KEY = 'rhh-cookie-accepted'

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [cookieVisible, setCookieVisible] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    setCookieVisible(!localStorage.getItem(COOKIE_KEY))
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeNav = () => {
    setMenuOpen(false)
    setSearchOpen(false)
  }

  const acceptCookies = () => {
    localStorage.setItem(COOKIE_KEY, '1')
    setCookieVisible(false)
  }

  return (
    <SearchProvider>
      <ScrollToTop />
      <div className="rhh-app">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header
          menuOpen={menuOpen}
          searchOpen={searchOpen}
          scrolled={scrolled}
          onToggleMenu={() => {
            setSearchOpen(false)
            setMenuOpen((v) => !v)
          }}
          onToggleSearch={() => {
            setMenuOpen(false)
            setSearchOpen((v) => !v)
          }}
          onCloseNav={closeNav}
        />
        <main id="main-content">
          <Outlet />
        </main>
        <Footer />
        <MobileQuoteBar />
        <WhatsAppButton />
        {cookieVisible && <CookieBanner onAccept={acceptCookies} />}
      </div>
    </SearchProvider>
  )
}