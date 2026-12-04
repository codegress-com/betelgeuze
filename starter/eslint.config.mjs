import { defineConfig, globalIgnores } from "eslint/config"
import next from "eslint-config-next/core-web-vitals"
import nextTypescript from "eslint-config-next/typescript"

export default defineConfig([
  ...next,
  ...nextTypescript,
  globalIgnores([".next/**", ".next-test/**", "next-env.d.ts", ".pocketbase/**", "pb_data/**", "test-results/**", "playwright-report/**"]),
])
