"use client";

import { Search, Home, Store, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type FilterCategory = "ALL" | "KOST" | "UMKM";

interface SearchFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeFilter: FilterCategory;
  onFilterChange: (filter: FilterCategory) => void;
  kostCount: number;
  umkmCount: number;
}

export function SearchFilter({
  searchQuery,
  onSearchChange,
  activeFilter,
  onFilterChange,
  kostCount,
  umkmCount,
}: SearchFilterProps) {
  return (
    <div className="space-y-4">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Cari tempat..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 bg-secondary border-border"
        />
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-2">
        <Button
          variant={activeFilter === "ALL" ? "default" : "outline"}
          size="sm"
          onClick={() => onFilterChange("ALL")}
          className={`flex-1 ${
            activeFilter === "ALL"
              ? "bg-primary text-primary-foreground"
              : "hover:bg-secondary"
          }`}
        >
          <MapPin className="w-4 h-4 mr-2" />
          Semua
          <span className="ml-2 text-xs opacity-70">
            ({kostCount + umkmCount})
          </span>
        </Button>
        <Button
          variant={activeFilter === "KOST" ? "default" : "outline"}
          size="sm"
          onClick={() => onFilterChange("KOST")}
          className={`flex-1 ${
            activeFilter === "KOST"
              ? "bg-primary text-primary-foreground"
              : "hover:bg-secondary"
          }`}
        >
          <Home className="w-4 h-4 mr-2" />
          Kost
          <span className="ml-2 text-xs opacity-70">({kostCount})</span>
        </Button>
        <Button
          variant={activeFilter === "UMKM" ? "default" : "outline"}
          size="sm"
          onClick={() => onFilterChange("UMKM")}
          className={`flex-1 ${
            activeFilter === "UMKM"
              ? "bg-accent text-accent-foreground"
              : "hover:bg-secondary"
          }`}
        >
          <Store className="w-4 h-4 mr-2" />
          UMKM
          <span className="ml-2 text-xs opacity-70">({umkmCount})</span>
        </Button>
      </div>
    </div>
  );
}
