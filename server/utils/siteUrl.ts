import type { H3Event } from 'h3'

export const siteUrl = (event: H3Event) => useRuntimeConfig(event).public.siteUrl.replace(/\/+$/, '')
