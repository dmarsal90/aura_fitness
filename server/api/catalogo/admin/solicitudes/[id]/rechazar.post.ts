export default defineEventHandler(async (event) => {
  const id = routeId(event)
  const by = await approver(event)
  const service = serviceClient(event)
  await claimRequest(service, id, 'rejected', by)
  await logDecision(event, service, by, 'access_rejected')
  return { ok: true }
})
