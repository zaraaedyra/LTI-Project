"use client"

import { Search, MapPin, Home, Store } from "lucide-react"
import type { Category } from "@/lib/types"
import { cn } from "@/lib/utils"

interface HeroSectionProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  selectedCategory: Category | "ALL"
  onCategoryChange: (category: Category | "ALL") => void
  totalPlaces: number
  kostCount: number
  umkmCount: number
  onSearch: () => void
}

export function HeroSection({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  totalPlaces,
  kostCount,
  umkmCount,
  onSearch,
}: HeroSectionProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch()
  }

  return (
    <section className="bg-gradient-to-b from-blue-100 via-sky-50 to-slate-50 px-3 py-8 sm:px-4 lg:py-12">
      <div className="mx-auto max-w-4xl text-center">
        {/* Title */}
        <h1 className="text-balance text-2xl font-bold text-slate-900 md:text-4xl">
          Temukan Tempat Tinggal & Kuliner
        </h1>
        <p className="mt-2 text-pretty text-sm text-slate-600 md:text-base">
          di Sekitar Kampus Unsil 2, Tasikmalaya
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSubmit} className="mx-auto mb-6 mt-6 w-full max-w-2xl">
          <div className="flex w-full items-center gap-1.5 rounded-full border border-slate-200 bg-white p-1.5 shadow-lg focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
            <div className="relative flex min-w-0 flex-1 items-center">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 h-4 w-4 shrink-0 text-slate-400 md:h-5 md:w-5"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Cari kost atau UMKM..."
                aria-label="Cari kost atau UMKM"
                className="w-full min-w-0 bg-transparent py-2.5 pl-9 pr-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none md:py-3 md:pl-11 md:text-base"
              />
            </div>
            <button
              type="submit"
              aria-label="Cari"
              className="flex shrink-0 items-center justify-center gap-2 rounded-full bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 md:px-6 md:py-3 md:text-base"
            >
              <Search aria-hidden="true" className="h-4 w-4 md:h-5 md:w-5" />
              <span className="hidden md:inline">Cari</span>
            </button>
          </div>
        </form>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
          <button
            onClick={() => onCategoryChange("ALL")}
            className={cn(
              "flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-all md:px-5 md:text-base",
              selectedCategory === "ALL"
                ? "bg-blue-600 text-white shadow-md"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            )}
          >
            <MapPin className="h-4 w-4" />
            Semua
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-xs font-semibold",
                selectedCategory === "ALL"
                  ? "bg-blue-700 text-white"
                  : "bg-slate-100 text-slate-700"
              )}
            >
              {totalPlaces}
            </span>
          </button>
          <button
            onClick={() => onCategoryChange("KOST")}
            className={cn(
              "group flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-all md:px-5 md:text-base",
              selectedCategory === "KOST"
                ? "bg-blue-600 text-white shadow-md"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            )}
          >
            <Home className="icon-bounce-on-hover h-4 w-4" />
            Kost
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-xs font-semibold",
                selectedCategory === "KOST"
                  ? "bg-blue-700 text-white"
                  : "bg-blue-100 text-blue-700"
              )}
            >
              {kostCount}
            </span>
          </button>
          <button
            onClick={() => onCategoryChange("UMKM")}
            className={cn(
              "group flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-all md:px-5 md:text-base",
              selectedCategory === "UMKM"
                ? "bg-blue-600 text-white shadow-md"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            )}
          >
            <Store className="icon-bounce-on-hover h-4 w-4" />
            UMKM
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-xs font-semibold",
                selectedCategory === "UMKM"
                  ? "bg-blue-700 text-white"
                  : "bg-sky-100 text-sky-700"
              )}
            >
              {umkmCount}
            </span>
          </button>
        </div>

        {/* Results Count */}
        <p className="mt-4 text-sm text-slate-600">
          Menampilkan <span className="font-semibold text-slate-900">{totalPlaces}</span> tempat
        </p>
      </div>
    </section>
  )
}
