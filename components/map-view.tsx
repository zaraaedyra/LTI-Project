"use client"

import { useEffect, useRef } from "react"
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet"
import L from "leaflet"
import type { Place } from "@/lib/types"
import "leaflet/dist/leaflet.css"

// Custom marker icons (Blue palette) + pulsing ripple
// Pulse pakai warna lebih muda & transparan supaya tetap "lembut".
// Hasil divIcon di-cache di module-scope agar tidak dibuat ulang
// setiap render — penting saat ada banyak marker.
const buildIcon = (category: "KOST" | "UMKM") => {
  // Pin solid color
  const pinColor = category === "KOST" ? "#2563eb" : "#0ea5e9"
  // Pulse color: dibuat lebih muda agar terasa "biru muda transparan"
  const pulseColor = category === "KOST" ? "#60a5fa" : "#7dd3fc"

  const html = `
    <div class="kancil-marker" style="--pulse-color: ${pulseColor};">
      <span class="marker-pulse" aria-hidden="true"></span>
      <svg class="marker-pin" xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
        <circle cx="18" cy="18" r="16" fill="${pinColor}" stroke="white" stroke-width="3"/>
        <path d="${
          category === "KOST"
            ? "M18 10 L24 15 L24 25 L12 25 L12 15 Z M18 20 L18 25 M15 22 L21 22"
            : "M12 14 L24 14 L24 25 L12 25 Z M12 14 L18 10 L24 14 M15 18 L15 21 M21 18 L21 21"
        }" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>
  `
  return L.divIcon({
    html,
    className: "custom-marker",
    iconSize: [36, 36],
    // Anchor di tengah supaya pulse ring "mengelilingi" marker secara merata
    iconAnchor: [18, 18],
    popupAnchor: [0, -18],
  })
}

const ICONS = {
  KOST: buildIcon("KOST"),
  UMKM: buildIcon("UMKM"),
} as const

interface MapViewProps {
  places: Place[]
  selectedPlace: Place | null
  onMarkerClick: (place: Place) => void
}

function MapController({ selectedPlace }: { selectedPlace: Place | null }) {
  const map = useMap()

  useEffect(() => {
    if (selectedPlace) {
      map.flyTo([selectedPlace.coordinates.lat, selectedPlace.coordinates.lng], 17, {
        duration: 0.5,
      })
    }
  }, [selectedPlace, map])

  return null
}

export function MapView({ places, selectedPlace, onMarkerClick }: MapViewProps) {
  const mapRef = useRef<L.Map>(null)

  // Center of Unsil 2 area
  const center: [number, number] = [-7.382, 108.25]

  return (
    <MapContainer
      center={center}
      zoom={16}
      className="h-full w-full"
      ref={mapRef}
      zoomControl={true}
      preferCanvas={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapController selectedPlace={selectedPlace} />
      {places.map((place) => (
        <Marker
          key={place.id}
          position={[place.coordinates.lat, place.coordinates.lng]}
          icon={ICONS[place.category]}
          eventHandlers={{
            click: () => onMarkerClick(place),
          }}
        >
          <Popup>
            <div className="min-w-[160px] p-1">
              <h3 className="font-semibold text-slate-900">{place.name}</h3>
              <p className="mt-0.5 text-xs font-medium text-blue-600">{place.category}</p>
              <button
                onClick={() => onMarkerClick(place)}
                className="mt-2 text-xs font-medium text-blue-600 underline-offset-2 hover:underline"
              >
                Lihat detail
              </button>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
