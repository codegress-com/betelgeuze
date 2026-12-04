import { defineConfig, devices } from "@playwright/test"

const baseURL = "http://127.0.0.1:3100"

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,
  reporter: "list",
  use: {
    ...devices["Desktop Chrome"],
    baseURL,
    trace: "retain-on-failure",
  },
  webServer: {
    command: "python3 scripts/run.py --test --web-port 3100 --db-port 8190",
    url: baseURL,
    timeout: 60_000,
    gracefulShutdown: { signal: "SIGTERM", timeout: 8000 },
  },
})
