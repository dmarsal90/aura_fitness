import { defineConfig } from '@playwright/test'

// Runs against the dev server on 127.0.0.1:3000 (started here if it is not already running) and the local Supabase stack.
// shortcut: uses the installed Chrome instead of downloading Playwright's browsers; switch to the bundled ones for CI.
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  // The dev server sometimes shows a client-rendered page late on its first compile; the built Worker did not (5 runs in a row).
  retries: process.env.APP_URL ? 0 : 1,
  reporter: 'list',
  // The dev server compiles each page the first time it is asked for.
  expect: { timeout: 15_000 },
  use: { baseURL: process.env.APP_URL ?? 'http://127.0.0.1:3000', channel: 'chrome' },
  // With APP_URL set (for example a running `pnpm preview`) nothing is started.
  webServer: process.env.APP_URL ? undefined : { command: 'pnpm dev --host 127.0.0.1', url: 'http://127.0.0.1:3000', reuseExistingServer: true, timeout: 120_000 },
})
