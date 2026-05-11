"use client"

import { AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface ReportButtonProps {
  variant?: "card" | "modal"
  className?: string
}

export function ReportButton({ variant = "card", className }: ReportButtonProps) {
  const INSTAGRAM_LINK = "https://www.instagram.com/kancil2.digimaps?igsh=eGtlNXVtN2U2Mjlj"

  const handleReport = () => {
    window.open(INSTAGRAM_LINK, "_blank", "noopener,noreferrer")
  }

  if (variant === "card") {
    return (
      <button
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          handleReport()
        }}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1",
          className
        )}
        aria-label="Laporkan masalah ke admin"
        title="Laporkan masalah ke admin"
      >
        <AlertCircle className="h-3.5 w-3.5" />
        <span>Lapor</span>
      </button>
    )
  }

  // Modal variant - full width button
  return (
    <button
      onClick={handleReport}
      className={cn(
        "flex w-full items-center justify-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2",
        className
      )}
      aria-label="Laporkan masalah ke admin"
    >
      <AlertCircle className="h-4 w-4" />
      Lapor Masalah ke Admin
    </button>
  )
}
