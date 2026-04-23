"use client";

import { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { places, Place } from "@/lib/data";
import { LocationCard } from "@/components/location-card";
import { HeaderIllustration } from "@/components/header-illustration";
import { DecorativeLeaves } from "@/components/decorative-leaves";
import { MapPin, Home, Store, Search, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Dynamic import for MapView to avoid SSR issues with Leaflet
const MapView = dynamic(() => import("@/components/map-view").then((mod) => ({ default: mod.MapView })), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-secondary/50 rounded-2xl">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <span className="text-muted-foreground">Memuat peta...</span>
      </div>
    </div>
  ),
});

type FilterCategory = "ALL" | "KOST" | "UMKM";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("ALL");
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  const kostCount = places.filter((p) => p.kategori === "KOST").length;
  const umkmCount = places.filter((p) => p.kategori === "UMKM").length;

  const filteredPlaces = useMemo(() => {
    return places.filter((place) => {
      const matchesSearch = place.nama
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesFilter =
        activeFilter === "ALL" || place.kategori === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, activeFilter]);

  const handlePlaceSelect = (place: Place) => {
    setSelectedPlace(place);
    // Scroll to map on mobile
    const mapSection = document.getElementById("map-section");
    if (mapSection && window.innerWidth < 768) {
      mapSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Header Illustration */}
      <HeaderIllustration />

      {/* Search Section */}
      <section className="relative -mt-8 z-10 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-card rounded-full shadow-lg border border-border p-2 flex items-center gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Cari kost atau UMKM di sekitar kampus..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 h-12 border-0 bg-transparent focus-visible:ring-0 text-base"
              />
            </div>
            <Button className="h-10 px-6 rounded-full bg-primary hover:bg-primary/90">
              <Search className="w-4 h-4 mr-2" />
              Cari
            </Button>
          </div>
        </div>
      </section>

      {/* Title Section */}
      <section className="py-12 text-center px-4">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 text-balance">
          Temukan Tempat Tinggal & Kuliner
        </h1>
        <p className="text-muted-foreground text-lg">
          di Sekitar Kampus
        </p>
      </section>

      {/* Category Tabs */}
      <section className="px-4 mb-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center gap-3 flex-wrap">
            <Button
              variant={activeFilter === "ALL" ? "default" : "outline"}
              onClick={() => setActiveFilter("ALL")}
              className={`rounded-full px-6 ${
                activeFilter === "ALL"
                  ? "bg-primary text-primary-foreground"
                  : "bg-card hover:bg-secondary"
              }`}
            >
              <MapPin className="w-4 h-4 mr-2" />
              Semua Tempat
              <span className="ml-2 bg-white/20 px-2 py-0.5 rounded-full text-xs">
                {kostCount + umkmCount}
              </span>
            </Button>
            <Button
              variant={activeFilter === "KOST" ? "default" : "outline"}
              onClick={() => setActiveFilter("KOST")}
              className={`rounded-full px-6 ${
                activeFilter === "KOST"
                  ? "bg-emerald-500 text-white hover:bg-emerald-600"
                  : "bg-card hover:bg-emerald-50 border-emerald-200"
              }`}
            >
              <Home className="w-4 h-4 mr-2" />
              Kost
              <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                activeFilter === "KOST" ? "bg-white/20" : "bg-emerald-100 text-emerald-700"
              }`}>
                {kostCount}
              </span>
            </Button>
            <Button
              variant={activeFilter === "UMKM" ? "default" : "outline"}
              onClick={() => setActiveFilter("UMKM")}
              className={`rounded-full px-6 ${
                activeFilter === "UMKM"
                  ? "bg-amber-500 text-white hover:bg-amber-600"
                  : "bg-card hover:bg-amber-50 border-amber-200"
              }`}
            >
              <Store className="w-4 h-4 mr-2" />
              UMKM
              <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                activeFilter === "UMKM" ? "bg-white/20" : "bg-amber-100 text-amber-700"
              }`}>
                {umkmCount}
              </span>
            </Button>
          </div>
        </div>
      </section>

      {/* Places Grid */}
      <section className="px-4 pb-12">
        <div className="max-w-7xl mx-auto">
          {/* Results Count */}
          <div className="mb-6 text-center">
            <p className="text-muted-foreground">
              Menampilkan{" "}
              <span className="text-foreground font-semibold">
                {filteredPlaces.length}
              </span>{" "}
              tempat
            </p>
          </div>
          
          {filteredPlaces.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredPlaces.map((place) => (
                <LocationCard
                  key={place.id}
                  place={place}
                  isSelected={selectedPlace?.id === place.id}
                  onSelect={handlePlaceSelect}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-4">
                <MapPin className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-foreground text-lg mb-2">
                Tidak ada hasil
              </h3>
              <p className="text-muted-foreground">
                Coba ubah kata kunci atau filter pencarian
              </p>
            </div>
          )}
          
          {/* Load More Button (if needed) */}
          {filteredPlaces.length > 8 && (
            <div className="text-center mt-8">
              <Button variant="outline" className="rounded-full px-8">
                Lihat Lebih Banyak
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Map Section */}
      <section id="map-section" className="relative bg-accent/30 py-16 overflow-hidden">
        {/* Decorative leaves */}
        <DecorativeLeaves />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          {/* Section Title */}
          <div className="text-center mb-8">
            <p className="text-primary text-sm font-medium mb-2">Lokasi Sekitar Kampus</p>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              Lihat di Peta
            </h2>
          </div>
          
          {/* Filter Tabs for Map */}
          <div className="flex justify-center gap-2 mb-6 flex-wrap">
            <Button
              size="sm"
              variant={activeFilter === "ALL" ? "default" : "outline"}
              onClick={() => setActiveFilter("ALL")}
              className={`rounded-full ${
                activeFilter === "ALL" ? "bg-foreground text-background" : "bg-card"
              }`}
            >
              Semua
            </Button>
            <Button
              size="sm"
              variant={activeFilter === "KOST" ? "default" : "outline"}
              onClick={() => setActiveFilter("KOST")}
              className={`rounded-full ${
                activeFilter === "KOST" ? "bg-emerald-500 text-white" : "bg-card"
              }`}
            >
              Kost
            </Button>
            <Button
              size="sm"
              variant={activeFilter === "UMKM" ? "default" : "outline"}
              onClick={() => setActiveFilter("UMKM")}
              className={`rounded-full ${
                activeFilter === "UMKM" ? "bg-amber-500 text-white" : "bg-card"
              }`}
            >
              UMKM
            </Button>
          </div>
          
          {/* Map */}
          <div className="h-[400px] md:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden shadow-xl">
            <MapView
              places={filteredPlaces}
              selectedPlace={selectedPlace}
              onPlaceSelect={handlePlaceSelect}
            />
          </div>
          
          {/* Legend */}
          <div className="flex justify-center gap-6 mt-6">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-emerald-500" />
              <span className="text-sm text-muted-foreground">Kost ({kostCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-amber-500" />
              <span className="text-sm text-muted-foreground">UMKM ({umkmCount})</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <MapPin className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg">KampusSpot</span>
          </div>
          <p className="text-background/60 text-sm">
            Direktori Kost & UMKM di Sekitar Kampus
          </p>
          <p className="text-background/40 text-xs mt-4">
            &copy; 2026 KampusSpot. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Selected Place Popup on Mobile */}
      {selectedPlace && (
        <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-card border-t border-border p-4 rounded-t-2xl shadow-lg animate-in slide-in-from-bottom duration-300">
          <div className="flex items-start gap-3">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                selectedPlace.kategori === "KOST"
                  ? "bg-emerald-100"
                  : "bg-amber-100"
              }`}
            >
              {selectedPlace.kategori === "KOST" ? (
                <Home className="w-6 h-6 text-emerald-600" />
              ) : (
                <Store className="w-6 h-6 text-amber-600" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground truncate">
                {selectedPlace.nama}
              </h3>
              <p className="text-sm text-muted-foreground">
                {selectedPlace.kategori}
              </p>
              {selectedPlace.kontak && (
                <a
                  href={`tel:${selectedPlace.kontak}`}
                  className="text-sm text-primary"
                >
                  {selectedPlace.kontak}
                </a>
              )}
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setSelectedPlace(null)}
              >
                Tutup
              </Button>
              <Button
                size="sm"
                onClick={() => window.open(selectedPlace.gmapsLink, "_blank")}
              >
                <MapPin className="w-4 h-4 mr-1" />
                Maps
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
