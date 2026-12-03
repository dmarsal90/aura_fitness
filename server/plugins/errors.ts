// Expected failures (wrong password, rate limit) are logged where they happen; this catches the server faults.
export default defineNitroPlugin((nitro) => {
  nitro.hooks.hook('error', (error, context) => {
    const status = (error as { statusCode?: number }).statusCode ?? 500
    if (status < 500 || !context.event) return
    logEvent(context.event, 'error', 'server_error', { status, method: context.event.method, message: error.message.slice(0, 200) })
  })
})
