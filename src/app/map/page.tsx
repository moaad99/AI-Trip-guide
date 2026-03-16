"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Hotel, Utensils, Car, Landmark } from "lucide-react";
import { Card } from "@/components/ui/card";

const PLACES = [
  { id: "1", name: "Grand Plaza Hotel", type: "hotel", lat: 41.3851, lng: 2.1734 },
  { id: "2", name: "Sagrada Familia", type: "attraction", lat: 41.4036, lng: 2.1744 },
  { id: "3", name: "La Rambla Restaurant", type: "restaurant", lat: 41.3818, lng: 2.1761 },
  { id: "4", name: "Car Rental Center", type: "rental", lat: 41.3784, lng: 2.1926 },
  { id: "5", name: "Seaside Resort", type: "hotel", lat: 41.3784, lng: 2.1926 },
];

const typeIcons = {
  hotel: Hotel,
  attraction: Landmark,
  restaurant: Utensils,
  rental: Car,
};

export default function MapPage() {
  const mapRef = useRef<HTMLDivElement>(null);
  const [selectedPlace, setSelectedPlace] = useState<(typeof PLACES)[0] | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const hasToken = !!process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

  useEffect(() => {
    if (typeof window === "undefined" || !mapRef.current) return;

    const loadMap = async () => {
      try {
        const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
        if (!token) {
          setMapLoaded(true);
          return;
        }

        const mapboxgl = (await import("mapbox-gl")).default;
        await import("mapbox-gl/dist/mapbox-gl.css");

        mapboxgl.accessToken = token;
        const container = mapRef.current;
        if (!container) return;
        const map = new mapboxgl.Map({
          container,
          style: "mapbox://styles/mapbox/light-v11",
          center: [2.1734, 41.3851],
          zoom: 12,
        });

        PLACES.forEach((place) => {
          const el = document.createElement("div");
          el.className = "w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white shadow-lg cursor-pointer";
          el.innerHTML = "•";

          new mapboxgl.Marker(el)
            .setLngLat([place.lng, place.lat])
            .setPopup(
              new mapboxgl.Popup().setHTML(
                `<div class="p-2"><strong>${place.name}</strong><br/><span class="text-sm text-gray-500">${place.type}</span></div>`
              )
            )
            .addTo(map);
        });

        setMapLoaded(true);
      } catch {
        setMapLoaded(true);
      }
    };

    loadMap();
  }, []);

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      <div className="container px-4 py-4">
        <h1 className="text-2xl font-bold">Interactive Travel Map</h1>
        <p className="text-muted-foreground text-sm">
          Explore hotels, attractions, restaurants, and rental agencies
        </p>
      </div>
      <div className="flex-1 relative">
        <div ref={mapRef} className="absolute inset-0 w-full h-full min-h-[400px]" />
        {!hasToken && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted/50 z-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center p-8 max-w-md bg-background rounded-xl border shadow-lg mx-4"
            >
              <MapPin className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="font-semibold text-lg mb-2">Map Preview</h3>
              <p className="text-muted-foreground mb-4">
                Add your Mapbox token to enable the interactive map. Get a free
                token at{" "}
                <a
                  href="https://mapbox.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline"
                >
                  mapbox.com
                </a>
              </p>
              <p className="text-sm text-muted-foreground">
                Set NEXT_PUBLIC_MAPBOX_TOKEN in your .env.local file
              </p>
            </motion.div>
          </div>
        )}
        <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 z-20">
          <Card className="p-4">
            <h4 className="font-semibold mb-2">Places on map</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {PLACES.map((place) => {
                const Icon = typeIcons[place.type as keyof typeof typeIcons] || MapPin;
                return (
                  <button
                    key={place.id}
                    onClick={() => setSelectedPlace(place)}
                    className={`w-full flex items-center gap-2 p-2 rounded-lg text-left hover:bg-muted transition-colors ${
                      selectedPlace?.id === place.id ? "bg-muted" : ""
                    }`}
                  >
                    <Icon className="h-4 w-4 text-primary shrink-0" />
                    <span className="text-sm truncate">{place.name}</span>
                  </button>
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
