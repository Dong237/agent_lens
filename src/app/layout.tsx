import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "@/styles/globals.css"
import Providers from "./providers"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "AgentLens - Track, Analyze & Personalize AI Agents",
  description: "Track, analyze, and personalize everything about AI agents. Built for founders, investors, and researchers.",
  keywords: ["AI agents", "agent analytics", "AI tracking", "agent intelligence"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
