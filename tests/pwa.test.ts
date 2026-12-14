import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'

const file = (path: string) => readFileSync(new URL(`../public${path}`, import.meta.url))

test('every manifest icon exists with the size it declares', () => {
  const { icons } = JSON.parse(file('/manifest.webmanifest').toString())
  for (const icon of icons) {
    const png = file(icon.src)
    assert.equal(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`, icon.sizes)
  }
})

test('the worker answers only page loads, with a notice when the network fails', async () => {
  const listeners: Record<string, (event: unknown) => void> = {}
  runInNewContext(file('/sw.js').toString(), {
    Response,
    fetch: () => Promise.reject(new TypeError('offline')),
    self: { addEventListener: (type: string, listener: (event: unknown) => void) => { listeners[type] = listener } },
  })
  const answer = (mode: string) => {
    let response: Promise<Response> | undefined
    listeners.fetch!({ request: { mode }, respondWith: (value: Promise<Response>) => { response = value } })
    return response
  }
  assert.equal(answer('cors'), undefined)
  const offline = await answer('navigate')!
  assert.equal(offline.status, 503)
  assert.match(await offline.text(), /Sin conexión/)
})
