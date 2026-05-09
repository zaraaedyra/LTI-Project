import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/ui/sonner"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Kancil2 - Kawasan Nongkrong & Cari Info Lokasi Unsil 2",
  description:
    "Kancil2 adalah aplikasi pemetaan spasial untuk menemukan Kost dan UMKM di sekitar Kampus Unsil 2, Tasikmalaya.",
  generator: "v0.app",
  keywords: ["kancil2", "kost", "umkm", "unsil", "tasikmalaya", "kampus", "mahasiswa"],
  authors: [{ name: "Kancil2 Team" }],
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f172a",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className="bg-slate-50">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Toaster position="top-center" richColors />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
