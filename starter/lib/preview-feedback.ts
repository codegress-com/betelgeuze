"use client"

import PocketBase, { BaseAuthStore, ClientResponseError, type RecordModel } from "pocketbase"

export type FeedbackStatus = "new" | "reviewed"

export interface FeedbackRecord extends RecordModel {
  message: string
  route: string
  revision: string
  status: FeedbackStatus
  created: string
}

export const revision = process.env.NEXT_PUBLIC_BETELGEUZE_REVISION || "local"
const endpoint = process.env.NEXT_PUBLIC_POCKETBASE_URL || "http://127.0.0.1:8090"
const client = new PocketBase(endpoint)
client.autoCancellation(false)

export const auth = {
  subscribe: (callback: (account: RecordModel | null) => void) =>
    client.authStore.onChange((_, account) => callback(client.authStore.isValid ? account : null), true),
  async refresh() {
    if (!client.authStore.isValid) return
    const token = client.authStore.token
    const refreshClient = new PocketBase(endpoint, new BaseAuthStore())
    refreshClient.authStore.save(token, client.authStore.record)
    try {
      const session = await refreshClient.collection("reviewers").authRefresh()
      if (client.authStore.token === token) client.authStore.save(session.token, session.record)
    } catch (error) {
      if (authRejected(error) && client.authStore.token === token) client.authStore.clear()
    }
  },
  signIn: (email: string, password: string) => client.collection("reviewers").authWithPassword(email, password),
  signOut: () => client.authStore.clear(),
}

const feedback = client.collection<FeedbackRecord>("preview_feedback")

export const review = {
  list: () => feedback.getFullList({ sort: "-created,-id" }),
  add: (message: string, route: string) => feedback.create({ message, route, revision, status: "new" }),
  update: (id: string, status: FeedbackStatus) => feedback.update(id, { status }),
}

export function authRejected(error: unknown) {
  return error instanceof ClientResponseError && [401, 403, 404].includes(error.status)
}

export function downloadFeedback(records: FeedbackRecord[]) {
  const items = records.map(({ id, message, route, revision, status }) => ({
    id, message, route, revision, status,
  }))
  const file = new Blob([JSON.stringify({ schema: 1, items }, null, 2) + "\n"], { type: "application/json" })
  const url = URL.createObjectURL(file)
  const link = document.createElement("a")
  link.href = url
  link.download = "betelgeuze-feedback.json"
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
