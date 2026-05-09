"use client"

import { Home, Map, Menu, X, Handshake, MapPin } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { toast } from "sonner"

const PARTNER_FORM_URL = "https://forms.gle/MS2QgSxeEvXRqtSq9"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handlePartnerClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    toast.info("Menuju Formulir Pendaftaran Mitra Kancil2...", {
      description: "Tab baru akan terbuka sebentar lagi.",
      duration: 2500,
    })
    setMobileMenuOpen(false)
    void e
  }

  return (
    <header className="sticky top-0 z-50 bg-slate-900 text-white shadow-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="Kancil2 — Beranda"
        >
          {/*
            Logo: ikon pin lokasi di dalam "badge" rounded — merepresentasikan
            "spot/lokasi" yang sesuai dengan tujuan aplikasi (peta lokasi).
            Hover micro-interaction:
              - badge scale halus (1.05)
              - pin MapPin terangkat sedikit ke atas (mirip pin "menancap")
              - durasi 300ms easing ease-out
          */}
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-sky-400 shadow-md ring-1 ring-white/10 transition-transform duration-300 ease-out group-hover:scale-105"
          >
            <MapPin
              className="h-5 w-5 text-white transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
              strokeWidth={2.5}
            />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-sans text-lg font-bold tracking-tight">
              Kancil2
            </span>
            <span className="hidden text-[10px] font-medium text-sky-300 sm:block">
              Cari Info Lokasi Unsil 2
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
          >
            <Home className="h-4 w-4" />
            Beranda
          </Link>
          <Link
            href="#peta"
            className="flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
          >
            <Map className="h-4 w-4" />
            Peta
          </Link>
          <a
            href={PARTNER_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handlePartnerClick}
            className="flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            <Handshake className="h-4 w-4" />
            Jadi Mitra
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="border-t border-slate-800 bg-slate-900 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Home className="h-4 w-4" />
              Beranda
            </Link>
            <Link
              href="#peta"
              className="flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Map className="h-4 w-4" />
              Peta
            </Link>
            <a
              href={PARTNER_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handlePartnerClick}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-blue-700"
            >
              <Handshake className="h-4 w-4" />
              Jadi Mitra
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
