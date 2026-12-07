const HEADER_OFFSET = 76

export function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId)
  if (!el) return false

  const top =
    el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
  window.history.replaceState(null, '', `#${sectionId}`)
  return true
}