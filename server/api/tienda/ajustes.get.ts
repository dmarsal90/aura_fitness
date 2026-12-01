export default defineEventHandler(async (event) => {
  const client = storeClient(event)
  if (!client) return { whatsapp: null }
  const { data, error } = await client.from('store_settings').select('whatsapp_phone').maybeSingle()
  if (error) dbError(error)
  return { whatsapp: (data?.whatsapp_phone as string | null) ?? null }
})
