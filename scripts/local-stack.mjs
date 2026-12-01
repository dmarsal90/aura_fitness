// Service-role access to the LOCAL stack only. Needs `pnpm db:start`.
import { execFileSync } from 'node:child_process'
import { createClient } from '@supabase/supabase-js'

// shortcut: local stack only; accept a remote project when the deployment is set up.
export function localStack() {
  const status = execFileSync('pnpm', ['exec', 'supabase', 'status', '-o', 'env'], { encoding: 'utf8', env: { ...process.env, DO_NOT_TRACK: '1' }, stdio: ['ignore', 'pipe', 'ignore'] })
  const env = Object.fromEntries([...status.matchAll(/^(\w+)="(.*)"$/gm)].map(match => [match[1], match[2]]))
  if (!env.API_URL?.startsWith('http://127.0.0.1')) throw new Error('This script only runs against the local stack.')
  return { env, admin: createClient(env.API_URL, env.SERVICE_ROLE_KEY, { auth: { persistSession: false } }) }
}
