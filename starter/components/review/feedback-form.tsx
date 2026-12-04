"use client"

import { useState, type FormEvent } from "react"
import { AlertCircle, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { review, revision, type FeedbackRecord } from "@/lib/preview-feedback"
import { relativeRoute } from "@/lib/relative-route"

export function FeedbackForm({ defaultRoute, onAdded }: {
  defaultRoute: string
  onAdded: (feedback: FeedbackRecord) => void
}) {
  const [open, setOpen] = useState(false)
  const [route, setRoute] = useState(defaultRoute)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!relativeRoute(route.trim()) || !message.trim()) {
      setError("Enter a relative path such as /orders and a feedback message.")
      return
    }
    setError("")
    setSaving(true)
    try {
      const record = await review.add(message.trim(), route.trim())
      onAdded(record)
      setOpen(false)
      setMessage("")
      setRoute(defaultRoute)
    } catch {
      setError("Feedback could not be saved. Check your connection and try again.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={(value) => {
      if (!saving) {
        setError("")
        setOpen(value)
      }
    }}>
      <DialogTrigger asChild>
        <Button><Plus aria-hidden="true" /> Add feedback</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto bg-card">
        <DialogHeader>
          <DialogTitle>Add feedback</DialogTitle>
          <DialogDescription>Feedback will be linked to revision {revision}.</DialogDescription>
        </DialogHeader>
        <form className="grid gap-5" onSubmit={submit}>
          <div className="grid gap-2">
            <Label htmlFor="feedback-message">What would you change?</Label>
            <Textarea id="feedback-message" autoFocus required maxLength={2000}
              value={message} onChange={(event) => setMessage(event.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="feedback-route">Prototype path</Label>
            <Input id="feedback-route" required maxLength={200} value={route} placeholder="/orders"
              onChange={(event) => setRoute(event.target.value)} />
          </div>
          {error && <Alert variant="destructive" role="alert">
            <AlertCircle aria-hidden="true" /><AlertDescription>{error}</AlertDescription>
          </Alert>}
          <DialogFooter>
            <Button type="button" variant="outline" disabled={saving} onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={saving}>{saving ? "Saving…" : "Submit feedback"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
