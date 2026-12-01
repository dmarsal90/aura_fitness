export type AdminStage = 'anonymous' | 'enroll' | 'verify' | 'ready'

/** Where a listed admin stands. A second factor is always required. */
export function adminStage(hasVerifiedFactor: boolean, assuranceLevel: string | null | undefined): AdminStage {
  if (!hasVerifiedFactor) return 'enroll'
  return assuranceLevel === 'aal2' ? 'ready' : 'verify'
}

const MAX_ATTEMPTS = 5
const WINDOW_MS = 15 * 60_000
const attempts = new Map<string, { count: number, resetAt: number }>()

// shortcut: counted in this instance's memory only; add a Cloudflare rate limiting rule before deploying.
export function takeAttempt(key: string, now = Date.now()): boolean {
  if (attempts.size > 1000) {
    for (const [stored, entry] of attempts) if (entry.resetAt <= now) attempts.delete(stored)
  }
  let entry = attempts.get(key)
  if (!entry || entry.resetAt <= now) attempts.set(key, entry = { count: 0, resetAt: now + WINDOW_MS })
  entry.count += 1
  return entry.count <= MAX_ATTEMPTS
}

export function clearAttempts(key: string) {
  attempts.delete(key)
}
