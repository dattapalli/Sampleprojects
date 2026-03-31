import { defineConfig, devices } from "@playwright/test";
import dotenv from "dotenv";

const env = process.env.ENV || "dev";     // default dev
dotenv.config({ path: `.env.${env}` });    // loads .env.dev / .env.qa / .env.prod

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    baseURL: process.env.BASE_URL,        // now env-based
    trace: "on-first-retry",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ]
});