"use client"

import { useState, useMemo } from "react"
import dynamic from "next/dynamic"
import { MapPin, Frown, Compass } from "lucide-react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { PlaceCard } from "@/components/place-card"
import { PlaceModal } from "@/components/place-modal"
import { placesData } from "@/lib/data"
import type { Place, Category } from "@/lib/types"

// Dynamic import for Leaflet map to avoid SSR issues
const MapView = dynamic(() => import("@/components/map-view").then((mod) => mod.MapView), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-slate-100">
      <div className="flex flex-col items-center gap-2">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
        <span className="text-sm text-slate-500">Memuat peta...</span>
      </div>
    </div>
  ),
})

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<Category | "ALL">("ALL")
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null)
  const [showModal, setShowModal] = useState(false)

  const places = placesData

  // Filter places based on search and category
  const filteredPlaces = useMemo(() => {
    const q = searchQuery.toLowerCase().trim()
    return places.filter((place) => {
      const matchesSearch = q === "" || place.name.toLowerCase().includes(q)
      const matchesCategory = selectedCategory === "ALL" || place.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [places, searchQuery, selectedCategory])

  const kostCount = useMemo(
    () => places.filter((p) => p.category === "KOST").length,
    [places]
  )
  const umkmCount = useMemo(
    () => places.filter((p) => p.category === "UMKM").length,
    [places]
  )

  const handlePlaceClick = (place: Place) => {
    setSelectedPlace(place)
    setShowModal(true)
  }

  const handleSearch = () => {
    // Scroll to map section
    const mapEl = document.getElementById("peta")
    if (mapEl) {
      mapEl.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setSelectedPlace(null)
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header />

      {/* Hero: Search Bar + Filters */}
      <HeroSection
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        totalPlaces={filteredPlaces.length}
        kostCount={kostCount}
        umkmCount={umkmCount}
        onSearch={handleSearch}
      />

      {/* Map Section (top, below filters) */}
      <section
        id="peta"
        aria-labelledby="map-heading"
        className="border-y border-slate-200 bg-white px-3 py-6 sm:px-4 md:py-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-4 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2
                id="map-heading"
                className="flex items-center gap-2 text-xl font-bold text-slate-900 md:text-2xl"
              >
                <Compass className="h-5 w-5 text-blue-600" />
                Lihat di Peta
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Klik marker untuk melihat detail tempat.
              </p>
            </div>

            {/* Map Legend */}
            <div className="flex items-center gap-3 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-blue-600 ring-2 ring-white" />
                Kost
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-sky-500 ring-2 ring-white" />
                UMKM
              </span>
            </div>
          </div>

          <div className="relative h-[55vh] min-h-[360px] w-full overflow-hidden rounded-2xl border border-slate-200 shadow-sm md:h-[60vh]">
            <MapView
              places={filteredPlaces}
              selectedPlace={selectedPlace}
              onMarkerClick={handlePlaceClick}
            />
          </div>
        </div>
      </section>

      {/* List View Section (Grid) */}
      <section
        aria-labelledby="list-heading"
        className="px-3 py-8 sm:px-4 md:py-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2
                id="list-heading"
                className="flex items-center gap-2 text-xl font-bold text-slate-900 md:text-2xl"
              >
                <MapPin className="h-5 w-5 text-blue-600" />
                Daftar Tempat
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Menampilkan{" "}
                <span className="font-semibold text-slate-900">
                  {filteredPlaces.length}
                </span>{" "}
                tempat di sekitar Kampus Unsil 2.
              </p>
            </div>
          </div>

          {filteredPlaces.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <Frown className="h-10 w-10 text-slate-300" />
              <h3 className="mt-3 text-base font-semibold text-slate-900">
                Tidak ada tempat yang ditemukan
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Coba ubah kata kunci pencarian atau filter kategori.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredPlaces.map((place) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  onClick={() => handlePlaceClick(place)}
                  isSelected={selectedPlace?.id === place.id}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white px-4 py-6">
        <div className="mx-auto max-w-7xl text-center text-xs text-slate-500">
          <p>
            <span className="font-semibold text-slate-700">Kancil2</span> &middot;
            Kawasan Nongkrong & Cari Info Lokasi Unsil 2
          </p>
          <p className="mt-1">
            Dibuat untuk membantu mahasiswa Unsil 2 menemukan kost & kuliner terdekat.
          </p>
        </div>
      </footer>

      {/* Place Detail Modal */}
      {showModal && selectedPlace && (
        <PlaceModal place={selectedPlace} onClose={handleCloseModal} />
      )}
    </div>
  )
}
