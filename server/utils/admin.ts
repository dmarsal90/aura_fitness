import type { H3Event } from 'h3'
import type { z } from 'zod'

/** Every panel data route starts here. The returned client still runs under row security. */
export async function requireAdmin(event: H3Event) {
  const client = supabaseFor(event)
  const { stage } = await adminSession(client)
  if (stage !== 'ready') {
    logEvent(event, 'warn', 'admin_denied', { stage })
    throw createError({ statusCode: 401 })
  }
  return client
}

export async function readInput<T extends z.ZodType>(event: H3Event, schema: T): Promise<z.infer<T>> {
  const parsed = schema.safeParse(await readBody(event))
  if (!parsed.success) throw createError({ statusCode: 400, data: { fields: parsed.error.issues.map(issue => String(issue.path[0] ?? '')) } })
  return parsed.data
}

export function routeId(event: H3Event) {
  const id = getRouterParam(event, 'id') ?? ''
  if (!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) throw createError({ statusCode: 404 })
  return id
}

/** Database messages stay in the log; the browser gets a reason it can explain. */
export function dbError(error: { code?: string, message: string }): never {
  const conflicts: Record<string, string> = { AU001: 'needs-variants', AU002: 'insufficient-stock', AU003: 'last-variant', AU004: 'changed', AU005: 'too-many-photos', AU006: 'storage-full' }
  const conflict = conflicts[error.code ?? '']
  if (conflict) throw createError({ statusCode: 409, data: { reason: conflict } })
  if (error.code === 'P0002') throw createError({ statusCode: 404 })
  if (error.code === '23505') throw createError({ statusCode: 409, data: { reason: error.message.startsWith('Duplicate attribute combination') ? 'combination' : 'duplicate' } })
  if (error.code === '23503') throw createError({ statusCode: 409, data: { reason: 'in-use' } })
  if (error.code === '23514') throw createError({ statusCode: 400 })
  if (error.code === '42501') throw createError({ statusCode: 403 })
  console.error(JSON.stringify({ level: 'error', event: 'database_error', code: error.code, message: error.message.slice(0, 200) }))
  throw createError({ statusCode: 500 })
}
