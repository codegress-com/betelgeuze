import { readFileSync } from "node:fs"

const approved = new Set([
  "0BSD", "Apache-2.0", "BlueOak-1.0.0", "BSD-2-Clause", "BSD-3-Clause",
  "CC0-1.0", "ISC", "MIT", "Python-2.0",
])
const lock = JSON.parse(readFileSync(new URL("../package-lock.json", import.meta.url), "utf8"))
const inventory = new Map()
for (const [path, metadata] of Object.entries(lock.packages)) {
  if (!path) continue
  const name = metadata.name ?? path.split("node_modules/").at(-1)
  const license = metadata.license ?? "UNKNOWN"
  inventory.set(`${name}@${metadata.version}`, license)
}
let flagged = 0
for (const [pkg, license] of [...inventory].sort()) {
  const allowed = approved.has(license)
  if (!allowed) flagged += 1
  if (!allowed || process.argv.includes("--all")) {
    console.log(`${allowed ? "Allowed" : "Review"}  ${pkg}  ${license}`)
  }
}
console.log(`${inventory.size} npm lockfile entries checked, ${flagged} require review. Native PocketBase is outside this inventory.`)
process.exitCode = Number(flagged > 0)
