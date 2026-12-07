import { useEffect } from 'react'

const EMBED_SRC = 'https://www.instagram.com/embed.js'

function processEmbeds() {
  window.instgrm?.Embeds?.process()
}

export function useInstagramEmbed(deps = []) {
  useEffect(() => {
    const existing = document.querySelector(`script[src="${EMBED_SRC}"]`)

    if (existing) {
      processEmbeds()
      return undefined
    }

    const script = document.createElement('script')
    script.async = true
    script.src = EMBED_SRC
    script.onload = processEmbeds
    document.body.appendChild(script)

    return () => {
      script.onload = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- re-process when reel list changes
  }, deps)
}