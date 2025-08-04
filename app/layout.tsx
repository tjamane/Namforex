import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { WhatsAppWidget } from "@/components/whatsapp-widget"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "NAMFOREX - Professional Forex & Crypto Trading Mentorship",
  description:
    "Join NAMFOREX for expert forex and crypto trading mentorship, live signals, and professional trading education. Transform your trading journey with our proven strategies.",
  keywords: "forex trading, crypto trading, trading mentorship, trading signals, NAMFOREX",
  authors: [{ name: "NAMFOREX" }],
  openGraph: {
    title: "NAMFOREX - Professional Trading Mentorship",
    description: "Expert forex and crypto trading mentorship platform",
    type: "website",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-slate-900 text-white`}>
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <WhatsAppWidget />
      </body>
    </html>
  )
}
