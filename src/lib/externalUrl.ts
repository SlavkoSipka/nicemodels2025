/** A safe http(s) link from user input, or null. Adds https:// when missing. */
export function externalUrl(value: string | null | undefined): string | null {
  const raw = (value || '').trim()
  if (!raw || /\s/.test(raw)) return null
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(raw) ? raw : `https://${raw}`)
    const ok = (url.protocol === 'https:' || url.protocol === 'http:') && url.hostname.includes('.')
    return ok ? url.href : null
  } catch {
    return null
  }
}
