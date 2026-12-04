import type { Metadata } from "next"
import { ReviewWorkspace } from "@/components/review/workspace"
import { relativeRoute } from "@/lib/relative-route"

export const metadata: Metadata = { title: "Feedback" }

export default async function Feedback({ searchParams }: {
  searchParams: Promise<{ path?: string | string[] }>
}) {
  const { path } = await searchParams
  const targetRoute = typeof path === "string" && relativeRoute(path) ? path : "/feedback"
  return <ReviewWorkspace page="feedback" targetRoute={targetRoute} />
}
