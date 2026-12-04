import { readFile } from "node:fs/promises"
import { expect, test, type Page } from "@playwright/test"
import PocketBase from "pocketbase"

const demoPassword = "betelgeuze-demo"
const backendUrl = "http://127.0.0.1:8190"

async function signIn(page: Page, role: "reviewer" | "maintainer") {
  await page.getByLabel("Email").fill(role === "maintainer" ? "admin@betelgeuze.dev" : "reviewer@betelgeuze.dev")
  await page.getByLabel("Password").fill(demoPassword)
  await page.getByRole("button", { name: "Sign in" }).click()
  await expect(page.getByRole("button", { name: "Add feedback" })).toBeVisible()
}

test("reviewer submits path-specific feedback and sees it after reload", async ({ page }) => {
  const pageErrors: string[] = []
  page.on("pageerror", (error) => pageErrors.push(error.message))
  await page.goto("/feedback?path=%2Forders")
  await expect(page.getByRole("heading", { name: "Sign in to review" })).toBeVisible()
  await signIn(page, "reviewer")
  await expect(page.getByRole("button", { name: "Export JSON" })).toHaveCount(0)

  const addButton = page.getByRole("button", { name: "Add feedback" })
  await addButton.click()
  await expect(page.getByLabel("What would you change?")).toBeFocused()
  await expect(page.getByLabel("Prototype path")).toHaveValue("/orders")
  await page.keyboard.press("Escape")
  await expect(addButton).toBeFocused()
  await addButton.click()
  await page.getByLabel("What would you change?").fill("Preserve the order number during checkout.")
  await page.getByLabel("Prototype path").fill("https://example.test/orders")
  await page.getByRole("button", { name: "Submit feedback" }).click()
  await expect(page.getByRole("alert")).toContainText("Enter a relative path")
  await page.getByLabel("Prototype path").fill("/orders")
  await page.getByRole("button", { name: "Submit feedback" }).click()
  await expect(page.getByText("Feedback submitted.")).toBeVisible()
  await page.reload()
  const note = page.getByRole("listitem").filter({ hasText: "Preserve the order number during checkout." })
  await expect(note).toContainText("/orders")
  await expect(note).toContainText("Revision local")
  await expect(note).toContainText("New")
  await expect(page.getByRole("button", { name: "Mark as reviewed" })).toHaveCount(0)
  await page.getByRole("button", { name: "Sign out" }).click()
  await expect(page.getByRole("heading", { name: "Sign in to review" })).toBeVisible()
  expect(pageErrors).toEqual([])
})

test("maintainer filters, reviews, reopens and exports notes on a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto("/feedback")
  await signIn(page, "maintainer")
  await page.getByRole("searchbox", { name: "Search feedback" }).fill("easier to scan on a phone")
  const note = page.getByRole("listitem").filter({ hasText: "Make the review status easier to scan on a phone." })
  await expect(note).toBeVisible()
  await page.getByLabel("Filter by status").selectOption("reviewed")
  await expect(page.getByText("No feedback matches your filters.")).toBeVisible()
  await page.getByLabel("Filter by status").selectOption("all")
  await note.getByRole("button", { name: "Mark as reviewed" }).click()
  await expect(note.getByRole("button", { name: "Reopen" })).toBeVisible()
  await page.reload()
  await expect(note.getByRole("button", { name: "Reopen" })).toBeVisible()
  await note.getByRole("button", { name: "Reopen" }).click()
  await expect(note.getByRole("button", { name: "Mark as reviewed" })).toBeVisible()
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(360)

  const pending = page.waitForEvent("download")
  await page.getByRole("button", { name: "Export JSON" }).click()
  const download = await pending
  expect(download.suggestedFilename()).toBe("betelgeuze-feedback.json")
  const data = JSON.parse(await readFile(await download.path(), "utf8"))
  expect(data.schema).toBe(1)
  expect(data.items).toEqual(expect.arrayContaining([
    expect.objectContaining({ id: "demofeedback002", route: "/", revision: "local", status: "new" }),
    expect.objectContaining({ id: "demofeedback003", status: "reviewed" }),
  ]))
})

test("PocketBase enforces preview access rules independent of the UI", async () => {
  const administrator = new PocketBase(backendUrl)
  await administrator.collection("_superusers").authWithPassword("admin@betelgeuze.dev", demoPassword)
  expect(administrator.authStore.isSuperuser).toBe(true)

  const anonymous = new PocketBase(backendUrl)
  expect(await anonymous.collection("preview_feedback").getFullList()).toEqual([])

  const reviewer = new PocketBase(backendUrl)
  await reviewer.collection("reviewers").authWithPassword("reviewer@betelgeuze.dev", demoPassword)
  const record = await reviewer.collection("preview_feedback").getOne("demofeedback003")
  await expect(reviewer.collection("preview_feedback").update(record.id, { status: "new" })).rejects.toMatchObject({ status: 404 })

  const maintainer = new PocketBase(backendUrl)
  await maintainer.collection("reviewers").authWithPassword("admin@betelgeuze.dev", demoPassword)
  await expect(maintainer.collection("preview_feedback").update(record.id, { message: "Change original note" }))
    .rejects.toMatchObject({ status: 404 })
  await expect(anonymous.collection("preview_feedback").getOne(record.id)).rejects.toMatchObject({ status: 404 })
})
