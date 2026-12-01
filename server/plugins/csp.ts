// Only in builds: the dev server needs inline scripts and websockets of its own.
export default defineNitroPlugin((nitro) => {
  if (import.meta.dev) return
  nitro.hooks.hook('render:html', (html, { event }) => {
    const nonce = crypto.randomUUID().replaceAll('-', '')
    // Vue escapes "<" in content and payload, so these are only the tags Nuxt wrote.
    for (const part of ['head', 'bodyPrepend', 'body', 'bodyAppend'] as const)
      html[part] = html[part].map(chunk => chunk.replace(/<script/g, `<script nonce="${nonce}"`))
    setResponseHeader(event, 'Content-Security-Policy', [
      `default-src 'self'`,
      `script-src 'self' 'nonce-${nonce}'`,
      // Vue and the charts set style attributes.
      `style-src 'self' 'unsafe-inline'`,
      // data: for the authenticator QR, blob: for photo previews.
      `img-src 'self' data: blob:`,
      `object-src 'none'`,
      `base-uri 'self'`,
      `form-action 'self'`,
      `frame-ancestors 'none'`,
    ].join('; '))
  })
})
