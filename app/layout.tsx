import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "CopConnectX - Connecting Cops. Enhancing Response.",
  description:
    "A real-time dispatch, profiling, and coordination platform for Indian law enforcement. Fast reports. Smart tracking. Safer outcomes.",
  keywords: "police dispatch, law enforcement, real-time tracking, citizen profiling, Indian police technology",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-gray-900 text-white min-h-screen`}>
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
