"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import type { RecordModel } from "pocketbase"
import {
  AlertCircle, ArrowUpRight, Check, ClipboardList, Download, GitCommitHorizontal,
  LayoutGrid, LogOut, MessageSquare, PanelsTopLeft, Search,
} from "lucide-react"
import project from "@/.betelgeuze/project.json"
import { SignIn } from "@/components/review/sign-in"
import { FeedbackForm } from "@/components/review/feedback-form"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import {
  auth, downloadFeedback, review, revision, type FeedbackRecord, type FeedbackStatus,
} from "@/lib/preview-feedback"

type Page = "overview" | "feedback"

const dateFormat = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" })

export function ReviewWorkspace({ page, targetRoute }: { page: Page; targetRoute?: string }) {
  const [account, setAccount] = useState<RecordModel | null>(null)

  useEffect(() => {
    const unsubscribe = auth.subscribe(setAccount)
    void auth.refresh()
    return unsubscribe
  }, [])

  return (
    <div className="min-h-dvh">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex min-h-17 max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-7">
          <Link href="/" className="flex min-w-0 items-center gap-3 rounded-sm font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-ring">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
              <PanelsTopLeft size={17} aria-hidden="true" />
            </span>
            <span className="min-w-0 break-words">{project.name}</span>
          </Link>
          {account && <Button variant="ghost" size="sm" onClick={auth.signOut}>
            <LogOut aria-hidden="true" /> Sign out
          </Button>}
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl md:grid-cols-[12.5rem_minmax(0,1fr)]">
        {account && <aside className="border-b border-border px-4 py-4 md:min-h-[calc(100dvh-4.25rem)] md:border-r md:border-b-0 md:py-8">
          <nav aria-label="Workspace" className="flex gap-2 md:flex-col">
            <NavItem href="/" active={page === "overview"}><LayoutGrid aria-hidden="true" /> Overview</NavItem>
            <NavItem href="/feedback" active={page === "feedback"}><MessageSquare aria-hidden="true" /> Feedback</NavItem>
          </nav>
        </aside>}
        <main className={account ? "min-w-0 px-4 py-7 sm:px-7 md:py-10" : "px-4 pb-8 md:col-span-2"}>
          {account
            ? <Board key={account.id} page={page} targetRoute={targetRoute ?? "/"} canReview={account.role === "maintainer"} />
            : <SignIn />}
        </main>
      </div>
    </div>
  )
}

function NavItem({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link href={href} aria-current={active ? "page" : undefined}
      className="flex min-h-10 items-center gap-2.5 rounded-lg px-3 text-sm font-medium text-muted-foreground outline-ring hover:bg-secondary focus-visible:outline-2 aria-[current=page]:bg-secondary aria-[current=page]:font-semibold aria-[current=page]:text-primary [&_svg]:size-4">
      {children}
    </Link>
  )
}

function Board({ page, targetRoute, canReview }: { page: Page; targetRoute: string; canReview: boolean }) {
  const [records, setRecords] = useState<FeedbackRecord[] | null>(null)
  const [loadError, setLoadError] = useState(false)
  const [retry, setRetry] = useState(0)
  const [notice, setNotice] = useState("")
  const [changeError, setChangeError] = useState("")
  const [updating, setUpdating] = useState("")
  const [filter, setFilter] = useState("all")
  const [search, setSearch] = useState("")
  const overview = page === "overview"

  useEffect(() => {
    let active = true
    void review.list().then((items) => {
      if (active) setRecords(items)
    }).catch(() => {
      if (active) setLoadError(true)
    })
    return () => { active = false }
  }, [retry])

  function added(record: FeedbackRecord) {
    setRecords((items) => [record, ...(items ?? [])])
    setNotice("Feedback submitted.")
    setChangeError("")
    setFilter("all")
    setSearch("")
  }

  async function changeStatus(record: FeedbackRecord) {
    setUpdating(record.id)
    setChangeError("")
    setNotice("")
    const status: FeedbackStatus = record.status === "new" ? "reviewed" : "new"
    try {
      const updated = await review.update(record.id, status)
      setRecords((items) => items?.map((item) => item.id === record.id ? updated : item) ?? [])
      setNotice(status === "reviewed" ? "Feedback marked as reviewed." : "Feedback reopened.")
    } catch {
      setChangeError("The status could not be updated. Check your connection and try again.")
    } finally {
      setUpdating("")
    }
  }

  const query = search.trim().toLowerCase()
  const visible = overview ? records?.slice(0, 3) : records?.filter((item) =>
    (filter === "all" || item.status === filter) &&
    [item.message, item.route, item.revision].some((value) => value.toLowerCase().includes(query))
  )

  return (
    <>
      <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{overview ? "Prototype overview" : "Feedback"}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {overview ? "Review this preview and collect input for the next iteration." : "Review notes by prototype path and revision."}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {!overview && canReview && <Button variant="outline" disabled={!records?.length}
            onClick={() => downloadFeedback(records ?? [])}>
            <Download aria-hidden="true" /> Export JSON
          </Button>}
          {records && <FeedbackForm key={targetRoute} defaultRoute={targetRoute} onAdded={added} />}
        </div>
      </header>
      {overview && <dl className="mb-7 grid grid-cols-2 gap-3 lg:grid-cols-3">
        <Metric icon={GitCommitHorizontal} label="Revision" value={revision} className="col-span-2 lg:col-span-1" />
        <Metric icon={MessageSquare} label="New feedback" value={records?.filter((item) => item.status === "new").length ?? "—"} />
        <Metric icon={Check} label="Reviewed" value={records?.filter((item) => item.status === "reviewed").length ?? "—"} />
      </dl>}
      <div role="status" className={notice ? "mb-4 rounded-lg border border-border bg-card px-4 py-3 text-sm" : "sr-only"}>
        {notice}
      </div>
      {changeError && <Alert variant="destructive" role="alert" className="mb-4">
        <AlertCircle aria-hidden="true" /><AlertDescription>{changeError}</AlertDescription>
      </Alert>}
      <section aria-labelledby="queue-title" className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-4 sm:px-6">
          <h2 id="queue-title" className="text-base font-semibold">{overview ? "Recent feedback" : "Review queue"}</h2>
          {overview ? <Link href="/feedback" className="flex items-center gap-1.5 rounded-sm text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring">
            All feedback <ArrowUpRight size={14} aria-hidden="true" />
          </Link> : records && <div className="flex flex-wrap gap-2">
            <div className="relative min-w-0">
              <Search size={16} aria-hidden="true" className="pointer-events-none absolute top-2.5 left-2.5 text-muted-foreground" />
              <Input type="search" aria-label="Search feedback" placeholder="Search feedback" value={search}
                onChange={(event) => setSearch(event.target.value)} className="w-full pl-8 sm:w-50" />
            </div>
            <NativeSelect aria-label="Filter by status" value={filter} onChange={(event) => setFilter(event.target.value)}>
              <NativeSelectOption value="all">All statuses</NativeSelectOption>
              <NativeSelectOption value="new">New</NativeSelectOption>
              <NativeSelectOption value="reviewed">Reviewed</NativeSelectOption>
            </NativeSelect>
          </div>}
        </div>
        {loadError ? <div className="p-6 text-sm">
          <p role="alert" className="mb-3">Feedback could not be loaded.</p>
          <Button variant="outline" onClick={() => { setLoadError(false); setRetry(retry + 1) }}>Try again</Button>
        </div> : !visible ? <p role="status" className="p-6 text-sm text-muted-foreground">Loading feedback…</p>
          : visible.length === 0 ? <div className="grid justify-items-center gap-2 px-4 py-12 text-center">
            <ClipboardList className="size-8 text-primary" aria-hidden="true" />
            <p className="text-sm font-medium">{records?.length ? "No feedback matches your filters." : "No feedback yet."}</p>
          </div>
          : <ul className="divide-y divide-border">
            {visible.map((item) => (
              <li key={item.id} className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-6">
                <div className="min-w-0">
                  <p className="whitespace-pre-wrap [overflow-wrap:anywhere] text-sm font-medium">{item.message}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground [overflow-wrap:anywhere]">
                    <code>{item.route}</code>
                    <span>Revision {item.revision}</span>
                    <time dateTime={item.created.replace(" ", "T")}>{dateFormat.format(new Date(item.created.replace(" ", "T")))}</time>
                  </div>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
                  <Badge variant={item.status === "new" ? "secondary" : "outline"}>
                    {item.status === "new" ? "New" : "Reviewed"}
                  </Badge>
                  {!overview && canReview && <Button size="sm" variant="ghost" disabled={Boolean(updating)}
                    onClick={() => { void changeStatus(item) }}>
                    {item.status === "new" ? "Mark as reviewed" : "Reopen"}
                  </Button>}
                </div>
              </li>
            ))}
          </ul>}
      </section>
    </>
  )
}

function Metric({ icon: Icon, label, value, className = "" }: {
  icon: typeof Check
  label: string
  value: string | number
  className?: string
}) {
  return (
    <div className={`min-w-0 rounded-xl border border-border bg-card p-4 shadow-sm sm:p-5 ${className}`}>
      <dt className="flex items-center gap-2 text-sm text-muted-foreground"><Icon size={16} aria-hidden="true" /> {label}</dt>
      <dd className="mt-2 text-xl font-semibold tracking-tight [overflow-wrap:anywhere]">{value}</dd>
    </div>
  )
}
