import { defineConfig } from '@playwright/test'

// Runs against the dev server on 127.0.0.1:3000 (started here if it is not already running) and the local Supabase stack.
// shortcut: uses the installed Chrome instead of downloading Playwright's browsers; switch to the bundled ones for CI.
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:3000', channel: 'chrome' },
  webServer: { command: 'pnpm dev --host 127.0.0.1', url: 'http://127.0.0.1:3000', reuseExistingServer: true, timeout: 120_000 },
})
