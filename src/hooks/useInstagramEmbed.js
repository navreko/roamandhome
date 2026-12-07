import { useEffect } from 'react'

const EMBED_SRC = 'https://www.instagram.com/embed.js'
const TRIM_DELAYS_MS = [200, 600, 1500, 3000]

/** Instagram sets very tall inline heights on iframes — clamp for our card frame */
function trimEmbedIframes() {
  document.querySelectorAll('.reel-card__embed').forEach((wrap) => {
    const iframe = wrap.querySelector('iframe')
    if (!iframe) return

    iframe.setAttribute('loading', 'lazy')
    iframe.setAttribute('title', 'Instagram guest review')
    iframe.style.setProperty('width', '100%', 'important')
    iframe.style.setProperty('max-width', '100%', 'important')
    iframe.style.setProperty('min-width', '0', 'important')
    iframe.style.setProperty('height', '620px', 'important')
    iframe.style.setProperty('margin-top', '-72px', 'important')
    iframe.style.setProperty('border', '0', 'important')
    iframe.style.setProperty('display', 'block', 'important')
  })
}

function processEmbeds() {
  window.instgrm?.Embeds?.process()
  TRIM_DELAYS_MS.forEach((ms) => window.setTimeout(trimEmbedIframes, ms))
}

export function useInstagramEmbed(deps = []) {
  useEffect(() => {
    let observer

    const watchEmbeds = () => {
      observer?.disconnect()
      observer = new MutationObserver(() => trimEmbedIframes())
      document.querySelectorAll('.guest-reviews .reel-card__embed').forEach((node) => {
        observer.observe(node, { childList: true, subtree: true })
      })
      trimEmbedIframes()
    }

    const existing = document.querySelector(`script[src="${EMBED_SRC}"]`)

    if (existing) {
      processEmbeds()
      watchEmbeds()
      return () => observer?.disconnect()
    }

    const script = document.createElement('script')
    script.async = true
    script.src = EMBED_SRC
    script.onload = () => {
      processEmbeds()
      watchEmbeds()
    }
    document.body.appendChild(script)

    return () => {
      script.onload = null
      observer?.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- re-process when reel list changes
  }, deps)
}