"use client"

import { useState, type FormEvent } from "react"
import { AlertCircle, ArrowRight, LockKeyhole } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { auth } from "@/lib/preview-feedback"

export function SignIn() {
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    setError("")
    setSaving(true)
    try {
      await auth.signIn(String(fields.get("email")), String(fields.get("password")))
    } catch {
      setError("Sign-in failed. Check your preview account and try again.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="mx-auto mt-8 max-w-md rounded-xl border border-border bg-card p-6 shadow-sm sm:p-9">
      <LockKeyhole className="mb-5 size-10 rounded-lg bg-secondary p-2.5 text-primary" aria-hidden="true" />
      <h1 className="text-2xl font-semibold tracking-tight">Sign in to review</h1>
      <p className="mt-2 text-sm text-muted-foreground">Use the preview account provided by the project team.</p>
      <form className="mt-7 grid gap-5" onSubmit={submit}>
        <div className="grid gap-2">
          <Label htmlFor="reviewer-email">Email</Label>
          <Input id="reviewer-email" name="email" type="email" autoComplete="username" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="reviewer-password">Password</Label>
          <Input id="reviewer-password" name="password" type="password" autoComplete="current-password" required />
        </div>
        {error && <Alert variant="destructive" role="alert">
          <AlertCircle aria-hidden="true" /><AlertDescription>{error}</AlertDescription>
        </Alert>}
        <Button type="submit" disabled={saving} className="justify-between">
          {saving ? "Signing in…" : "Sign in"} <ArrowRight aria-hidden="true" />
        </Button>
      </form>
    </section>
  )
}
