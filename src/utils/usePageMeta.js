import { useEffect } from 'react'
import { SITE } from '../data/homeContent'

function setMetaTag(attr, key, content) {
  if (!content) return
  let el = document.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function usePageMeta({ title, description, path = '/' }) {
  useEffect(() => {
    document.title = title
    setMetaTag('name', 'description', description)
    setMetaTag('property', 'og:title', title)
    setMetaTag('property', 'og:description', description)
    setMetaTag('property', 'og:image', SITE.heroImage)
    const url = `${typeof window !== 'undefined' ? window.location.origin : ''}${path}`
    setMetaTag('property', 'og:url', url)
  }, [title, description, path])
}