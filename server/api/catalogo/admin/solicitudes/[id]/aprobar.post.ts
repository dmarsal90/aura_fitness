// Creates the account without a password: the person sets it with the recovery link, then enrols the second factor.
export default defineEventHandler(async (event) => {
  const id = routeId(event)
  const by = await approver(event)
  const service = serviceClient(event)
  const email = await claimRequest(service, id, 'approved', by)
  const undo = () => service.from('access_requests').update({ status: 'pending', decided_by: null, decided_at: null }).eq('id', id)

  const { data, error } = await service.auth.admin.createUser({ email, email_confirm: true })
  if (error || !data.user) {
    await undo()
    throw createError({ statusCode: error?.code === 'email_exists' ? 409 : 503, data: { reason: error?.code === 'email_exists' ? 'exists' : undefined } })
  }
  const listed = await service.from('admin_users').insert({ user_id: data.user.id })
  if (listed.error) {
    logEvent(event, 'error', 'new_admin_not_listed', { code: listed.error.code })
    await service.auth.admin.deleteUser(data.user.id)
    await undo()
    throw createError({ statusCode: 503 })
  }
  await logDecision(event, service, by, 'access_approved')
  const { error: mailError } = await service.auth.resetPasswordForEmail(email)
  if (mailError) logEvent(event, 'error', 'welcome_email_failed', { status: mailError.status })
  return { mailed: !mailError }
})
