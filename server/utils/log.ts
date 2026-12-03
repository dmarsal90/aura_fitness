import type { H3Event } from 'h3'

type Fields = Record<string, string | number | boolean | null | undefined>

/**
 * One JSON line per event, so Workers Logs can filter by field.
 * Never pass passwords, codes, tokens or whole email addresses: use maskEmail.
 */
export function logEvent(event: H3Event, level: 'info' | 'warn' | 'error', name: string, fields: Fields = {}) {
  console[level](JSON.stringify({ level, event: name, ip: clientIp(event), path: event.path.split('?')[0], ...fields }))
}

export function maskEmail(email: string) {
  const [local = '', domain = ''] = email.split('@')
  return `${local.slice(0, 2)}***@${domain}`
}
