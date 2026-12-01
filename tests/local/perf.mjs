// Core Web Vitals of the built Worker on an emulated phone. Needs `pnpm build` and `pnpm preview` running (port 8787).
// Lab numbers on this machine, throttled like a mid-range phone; field data will differ.
import { chromium } from '@playwright/test'

const APP = process.env.APP_URL ?? 'http://127.0.0.1:8787'
const paths = ['/', '/catalogo', '/producto/biker', '/privacidad']
const browser = await chromium.launch({ channel: 'chrome' })
let failed = false

const median = values => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)]

async function measure(path) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
  const page = await context.newPage()
  const cdp = await context.newCDPSession(page)
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  await cdp.send('Network.enable')
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 })
  await page.addInitScript(() => {
    window.__vitals = { lcp: 0, cls: 0 }
    new PerformanceObserver(list => list.getEntries().forEach((entry) => { window.__vitals.lcp = entry.startTime })).observe({ type: 'largest-contentful-paint', buffered: true })
    new PerformanceObserver(list => list.getEntries().forEach((entry) => { if (!entry.hadRecentInput) window.__vitals.cls += entry.value })).observe({ type: 'layout-shift', buffered: true })
  })
  let bytes = 0
  page.on('response', (response) => { bytes += Number(response.headers()['content-length'] ?? 0) })
  await page.goto(APP + path, { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  const vitals = await page.evaluate(() => window.__vitals)
  await context.close()
  return { ...vitals, bytes }
}

// Median of three runs: a single throttled run moves by a few hundred milliseconds.
for (const path of paths) {
  const runs = []
  for (let i = 0; i < 3; i++) runs.push(await measure(path))
  const lcp = median(runs.map(run => run.lcp))
  const cls = median(runs.map(run => run.cls))
  const ok = lcp <= 2500 && cls <= 0.1
  failed ||= !ok
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${path.padEnd(18)} LCP ${Math.round(lcp)} ms  CLS ${cls.toFixed(3)}  ~${Math.round(runs[0].bytes / 1024)} kB transferred`)
}
await browser.close()
if (failed) process.exit(1)
