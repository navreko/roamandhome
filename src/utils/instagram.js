export function normalizeInstagramUrl(url) {
  if (!url || typeof url !== 'string') return ''
  const trimmed = url.trim()
  if (!trimmed.includes('instagram.com')) return ''
  try {
    const parsed = new URL(trimmed)
    parsed.search = ''
    parsed.hash = ''
    if (!parsed.pathname.endsWith('/')) {
      parsed.pathname += '/'
    }
    return parsed.toString()
  } catch {
    return ''
  }
}

export function isValidInstagramReel(url) {
  const normalized = normalizeInstagramUrl(url)
  return /instagram\.com\/(reel|p|tv)\//i.test(normalized)
}