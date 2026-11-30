// Creates a LOCAL admin account with a random password, shown once. Needs `pnpm db:start`.
import { execFileSync } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { createClient } from '@supabase/supabase-js'

const status = execFileSync('pnpm', ['exec', 'supabase', 'status', '-o', 'env'], { encoding: 'utf8', env: { ...process.env, DO_NOT_TRACK: '1' }, stdio: ['ignore', 'pipe', 'ignore'] })
const env = Object.fromEntries([...status.matchAll(/^(\w+)="(.*)"$/gm)].map(match => [match[1], match[2]]))
if (!env.API_URL?.startsWith('http://127.0.0.1')) throw new Error('This script only runs against the local stack.')

const email = process.argv[2] ?? 'admin@aura.test'
const password = randomBytes(18).toString('base64url')
const admin = createClient(env.API_URL, env.SERVICE_ROLE_KEY, { auth: { persistSession: false } })

const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true })
if (error) throw new Error(`Could not create ${email}: ${error.message}`)
const listed = await admin.from('admin_users').insert({ user_id: data.user.id })
if (listed.error) {
  await admin.auth.admin.deleteUser(data.user.id)
  throw new Error(`Could not grant the admin role: ${listed.error.message}`)
}

const current = existsSync('.env') ? readFileSync('.env', 'utf8') : ''
const missing = Object.entries({ NUXT_SUPABASE_URL: env.API_URL, NUXT_SUPABASE_KEY: env.PUBLISHABLE_KEY ?? env.ANON_KEY })
  .filter(([name]) => !new RegExp(`^${name}=`, 'm').test(current))
if (missing.length) writeFileSync('.env', `${current}${current && !current.endsWith('\n') ? '\n' : ''}${missing.map(([name, value]) => `${name}=${value}`).join('\n')}\n`, { mode: 0o600 })

console.log(`Correo:     ${email}\nContraseña: ${password}\nEntrar en:  http://127.0.0.1:3000/catalogo/login`)
