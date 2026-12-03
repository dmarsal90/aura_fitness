import assert from 'node:assert/strict'
import { test } from 'node:test'
import { accessRequestMail } from '../server/utils/accessMail.ts'

test('the requester text cannot inject markup into the admin mail', () => {
  const html = accessRequestMail('<img src=x onerror=alert(1)>', 'a"b@x.com', 'https://x.test/p?a=1&b="2"')
  assert.ok(!html.includes('<img'))
  assert.ok(html.includes('&lt;img src=x onerror=alert(1)&gt;'))
  assert.ok(html.includes('a&quot;b@x.com'))
  assert.ok(html.includes('href="https://x.test/p?a=1&amp;b=&quot;2&quot;"'))
})
