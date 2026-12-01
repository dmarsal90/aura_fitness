import assert from 'node:assert/strict'
import { test } from 'node:test'
import { inquiryMessage, whatsappLink } from '../app/utils/whatsapp.ts'

const line = { name: 'Top Niña & Co', sku: 'TOP-M', attributes: 'Lila · M', quantity: 2, minor: 1050, currency: 'USD', url: 'https://aura.test/producto/top' }

test('message carries the variant, total and survives the URL', () => {
  const message = inquiryMessage([line, { ...line, sku: 'TOP-L', quantity: 1 }])
  assert.match(message, /Top Niña & Co \(Lila · M\)/)
  assert.match(message, /Total orientativo: 31,50/)
  const link = whatsappLink('+000 0000 0000', message)
  assert.ok(link.startsWith('https://wa.me/00000000000?text='))
  assert.equal(new URL(link).searchParams.get('text'), message)
  assert.doesNotMatch(inquiryMessage([line], true), /Cantidad/)
})
