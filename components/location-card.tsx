"use client";

import { Place } from "@/lib/data";
import { MapPin, Phone, ExternalLink, Home, Store } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface LocationCardProps {
  place: Place;
  isSelected: boolean;
  onSelect: (place: Place) => void;
}

// Generate a placeholder image based on category
const getPlaceholderImage = (kategori: string, index: number) => {
  const kostImages = [
    "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
  ];
  
  const umkmImages = [
    "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop",
  ];
  
  const images = kategori === "KOST" ? kostImages : umkmImages;
  return images[index % images.length];
};

export function LocationCard({ place, isSelected, onSelect }: LocationCardProps) {
  return (
    <Card
      className={`cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-lg overflow-hidden group ${
        isSelected
          ? "ring-2 ring-primary shadow-lg"
          : "hover:shadow-md"
      }`}
      onClick={() => onSelect(place)}
    >
      {/* Image */}
      <div className="relative h-36 overflow-hidden">
        <Image
          src={getPlaceholderImage(place.kategori, place.id)}
          alt={place.nama}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        
        {/* Category Badge */}
        <Badge
          className={`absolute top-3 left-3 ${
            place.kategori === "KOST"
              ? "bg-emerald-500 hover:bg-emerald-600 text-white"
              : "bg-amber-500 hover:bg-amber-600 text-white"
          }`}
        >
          {place.kategori === "KOST" ? (
            <Home className="w-3 h-3 mr-1" />
          ) : (
            <Store className="w-3 h-3 mr-1" />
          )}
          {place.kategori}
        </Badge>
        
        {/* Maps button overlay */}
        <Button
          size="sm"
          className="absolute top-3 right-3 bg-white/90 hover:bg-white text-emerald-700 shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={(e) => {
            e.stopPropagation();
            window.open(place.gmapsLink, "_blank");
          }}
        >
          <ExternalLink className="w-3 h-3 mr-1" />
          Maps
        </Button>
      </div>
      
      <CardContent className="p-4">
        <h3 className="font-semibold text-foreground line-clamp-1 mb-2 text-base">
          {place.nama}
        </h3>
        
        <div className="flex items-center justify-between">
          {place.kontak ? (
            <a
              href={`tel:${place.kontak}`}
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="truncate">{place.kontak}</span>
            </a>
          ) : (
            <span className="text-sm text-muted-foreground">-</span>
          )}
          
          <Button
            size="sm"
            variant="ghost"
            className="h-8 w-8 p-0 text-primary hover:bg-primary/10"
            onClick={(e) => {
              e.stopPropagation();
              window.open(place.gmapsLink, "_blank");
            }}
          >
            <MapPin className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
