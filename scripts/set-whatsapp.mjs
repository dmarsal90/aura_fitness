// Saves the store's WhatsApp number in the LOCAL database. Usage: pnpm store:whatsapp +<country><number>
import { execFileSync } from 'node:child_process'

const phone = (process.argv[2] ?? '').replace(/[\s+()-]/g, '')
if (!/^[1-9][0-9]{7,14}$/.test(phone)) throw new Error('Give the number with its country code, digits only.')
execFileSync('docker', ['exec', 'supabase_db_aura-fitnessportwear', 'psql', '-U', 'postgres', '-q', '-v', 'ON_ERROR_STOP=1', '-c',
  `insert into public.store_settings (whatsapp_phone) values ('${phone}') on conflict (id) do update set whatsapp_phone = excluded.whatsapp_phone, updated_at = now()`], { stdio: 'inherit' })
console.log('WhatsApp number saved.')
