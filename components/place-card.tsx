"use client"

import { Home, Store, MapPin, ArrowUpRight } from "lucide-react"
import type { Place } from "@/lib/types"
import { cn } from "@/lib/utils"
import { ReportButton } from "./report-button"

interface PlaceCardProps {
  place: Place
  onClick: () => void
  isSelected?: boolean
}

export function PlaceCard({ place, onClick, isSelected }: PlaceCardProps) {
  const placeholderImage = "/placeholder-image.jpg"
  const isKost = place.category === "KOST"

  return (
    <button
      onClick={onClick}
      className={cn(
        "group flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
        isSelected && "border-blue-500 ring-2 ring-blue-500/30"
      )}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={place.image_url || placeholderImage}
          alt={place.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            if (target.src !== placeholderImage) {
              target.src = placeholderImage
            }
          }}
        />
        <div className="absolute left-3 top-3">
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm",
              isKost
                ? "bg-blue-600 text-white"
                : "bg-sky-500 text-white"
            )}
          >
            {isKost ? <Home className="h-3 w-3" /> : <Store className="h-3 w-3" />}
            {place.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-base font-semibold text-slate-900 group-hover:text-blue-700">
          {place.name}
        </h3>
        <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
          <MapPin className="h-3.5 w-3.5 text-sky-500" />
          <span className="truncate">Kampus Unsil 2, Tasikmalaya</span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
          <span className="text-xs font-medium text-slate-500">Lihat detail</span>
          <div className="flex items-center gap-2">
            <ReportButton variant="card" />
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </button>
  )
}
