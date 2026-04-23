"use client";

import { Place } from "@/lib/data";
import { MapPin, Phone, ExternalLink, Home, Store } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface PlaceCardProps {
  place: Place;
  isSelected: boolean;
  onSelect: (place: Place) => void;
}

export function PlaceCard({ place, isSelected, onSelect }: PlaceCardProps) {
  return (
    <Card
      className={`cursor-pointer transition-all duration-300 hover:scale-[1.02] ${
        isSelected
          ? "ring-2 ring-primary bg-primary/10"
          : "hover:bg-secondary/50"
      }`}
      onClick={() => onSelect(place)}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <Badge
                variant={place.kategori === "KOST" ? "default" : "secondary"}
                className={`text-xs ${
                  place.kategori === "KOST"
                    ? "bg-primary text-primary-foreground"
                    : "bg-accent text-accent-foreground"
                }`}
              >
                {place.kategori === "KOST" ? (
                  <Home className="w-3 h-3 mr-1" />
                ) : (
                  <Store className="w-3 h-3 mr-1" />
                )}
                {place.kategori}
              </Badge>
            </div>
            <h3 className="font-semibold text-foreground truncate mb-2">
              {place.nama}
            </h3>
            {place.kontak && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <Phone className="w-3.5 h-3.5" />
                <a
                  href={`tel:${place.kontak}`}
                  className="hover:text-primary transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  {place.kontak}
                </a>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <Button
              size="sm"
              variant="outline"
              className="h-8 w-8 p-0"
              onClick={(e) => {
                e.stopPropagation();
                window.open(place.gmapsLink, "_blank");
              }}
            >
              <MapPin className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="h-8 w-8 p-0"
              onClick={(e) => {
                e.stopPropagation();
                window.open(place.gmapsLink, "_blank");
              }}
            >
              <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
