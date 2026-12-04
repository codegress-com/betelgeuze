import type { Metadata } from "next"
import type { ReactNode } from "react"
import project from "@/.betelgeuze/project.json"
import "./globals.css"

export const metadata: Metadata = {
  title: { default: project.name, template: `%s · ${project.name}` },
  description: "An interactive prototype with a dedicated feedback workspace.",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
