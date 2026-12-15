import { defineConfig } from '@playwright/test'

const port = Number(process.env.POME_PORT || 5197)
const baseURL = 'http://127.0.0.1:' + port

export default defineConfig({
  testDir: 'tests',
  testMatch: '**/*.spec.ts',
  timeout: 18000,
  use: { baseURL, viewport: {width:1280,height:720} },
  webServer: {
    command: 'corepack pnpm dev --host 127.0.0.1 --strictPort --port ' + port,
    url: baseURL,
    reuseExistingServer: true,
  },
  projects: [{name:'chromium'}, {name:'webkit', use:{browserName:'webkit'}}],
})
