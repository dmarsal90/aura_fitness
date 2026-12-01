import { createClient } from '@supabase/supabase-js'
import type { H3Event } from 'h3'

/** Anonymous on purpose: the shop never sees the admin's cookie, so drafts cannot leak into it. */
export function storeClient(event: H3Event) {
  const { supabaseUrl, supabaseKey } = useRuntimeConfig(event)
  if (!supabaseUrl || !supabaseKey) return null
  return createClient(supabaseUrl, supabaseKey, { auth: { persistSession: false, autoRefreshToken: false } })
}
