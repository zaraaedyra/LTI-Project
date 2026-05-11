"use client"

import { useEffect } from "react"
import {
  X,
  MapPin,
  Navigation,
  MessageCircle,
  Home,
  Store,
} from "lucide-react"
import type { Place } from "@/lib/types"
import { cn } from "@/lib/utils"
import { ReportButton } from "./report-button"

interface PlaceModalProps {
  place: Place
  onClose: () => void
}

export function PlaceModal({ place, onClose }: PlaceModalProps) {
  const placeholderImage = "/placeholder-image.jpg"
  const isKost = place.category === "KOST"

  // Lock body scroll while modal is open
  useEffect(() => {
    const original = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = original
    }
  }, [])

  // Close on Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])

  const description =
    place.description ||
    (isKost
      ? "Pilihan tempat tinggal yang nyaman dan strategis di sekitar Kampus Unsil 2, cocok untuk mahasiswa yang mencari kost dekat kampus."
      : "Tempat kuliner & UMKM lokal di sekitar Kampus Unsil 2 yang ramah kantong mahasiswa, dengan menu khas dan suasana yang nyaman.")

  const openGoogleMaps = () => {
    const url =
      place.link_gmaps ||
      `https://www.google.com/maps/dir/?api=1&destination=${place.coordinates.lat},${place.coordinates.lng}`
    window.open(url, "_blank", "noopener,noreferrer")
  }

  const openWhatsApp = () => {
    if (place.contact) {
      const url = `https://wa.me/${place.contact}`
      window.open(url, "_blank", "noopener,noreferrer")
    }
  }

  return (
    <div
      className="fixed inset-0 z-[1100] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="place-modal-title"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Tutup detail"
          className="absolute right-3 top-3 z-10 rounded-full bg-white/95 p-2 shadow-md transition-colors hover:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <X className="h-5 w-5 text-slate-700" />
        </button>

        <div className="max-h-[90vh] overflow-y-auto">
          {/* Image */}
          <div className="relative aspect-video w-full bg-slate-100">
            <img
              src={place.image_url || placeholderImage}
              alt={place.name}
              className="h-full w-full object-cover"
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
                  "inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-semibold shadow-md",
                  isKost ? "bg-blue-600 text-white" : "bg-sky-500 text-white"
                )}
              >
                {isKost ? <Home className="h-4 w-4" /> : <Store className="h-4 w-4" />}
                {place.category}
              </span>
            </div>
          </div>

          <div className="p-5 md:p-6">
            {/* Title */}
            <h2
              id="place-modal-title"
              className="text-balance text-xl font-bold text-slate-900 md:text-2xl"
            >
              {place.name}
            </h2>

            {/* Location */}
            <div className="mt-2 flex items-start gap-2 text-sm text-slate-600">
              <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-sky-500" />
              <span>Sekitar Kampus Unsil 2, Tasikmalaya</span>
            </div>

            {/* Description */}
            <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-4">
              <h3 className="text-sm font-semibold text-slate-900">Deskripsi</h3>
              <p className="mt-1.5 text-pretty text-sm leading-relaxed text-slate-600">
                {description}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <button
                onClick={openGoogleMaps}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                <Navigation className="h-4 w-4" />
                Rute di Google Maps
              </button>
              {place.contact ? (
                <button
                  onClick={openWhatsApp}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-500 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  Hubungi WhatsApp
                </button>
              ) : (
                <button
                  disabled
                  className="flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-slate-200 px-4 py-3 text-sm font-semibold text-slate-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  Kontak Belum Tersedia
                </button>
              )}
            </div>

            {/* Report Button */}
            <div className="mt-3">
              <ReportButton variant="modal" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
