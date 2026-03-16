"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Plane, Hotel, Car, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useTripStore } from "@/store/trip-store";
import { formatPrice, formatDate } from "@/lib/utils";
import type { TripItem } from "@/types";

function TripItemCard({ item, onRemove }: { item: TripItem; onRemove: () => void }) {
  const icon =
    item.type === "flight"
      ? Plane
      : item.type === "hotel"
        ? Hotel
        : item.type === "car"
          ? Car
          : Car;

  const Icon = icon;
  const label =
    item.type === "flight"
      ? `${(item.data as { departureCity?: string }).departureCity} → ${(item.data as { arrivalCity?: string }).arrivalCity}`
      : item.type === "hotel"
        ? (item.data as { name?: string }).name
        : item.type === "car"
          ? `${(item.data as { brand?: string }).brand} ${(item.data as { model?: string }).model}`
          : (item.data as { name?: string }).name ?? "Activity";

  const price =
    item.type === "flight"
      ? (item.data as { price?: number }).price
      : item.type === "hotel"
        ? (item.data as { pricePerNight?: number }).pricePerNight
        : item.type === "car"
          ? (item.data as { pricePerDay?: number }).pricePerDay
          : (item.data as { price?: number }).price;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="flex items-center gap-4 p-4 rounded-lg border bg-card"
    >
      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium truncate">{label}</p>
        <p className="text-sm text-muted-foreground">
          {formatDate(item.date)} • {item.type}
        </p>
      </div>
      <div className="text-right">
        <p className="font-semibold">{price != null ? formatPrice(price) : "-"}</p>
      </div>
      <Button variant="ghost" size="icon" onClick={onRemove}>
        <Trash2 className="h-4 w-4 text-destructive" />
      </Button>
    </motion.div>
  );
}

export default function PlannerPage() {
  const { items, removeItem, clearTrip } = useTripStore();

  return (
    <div className="container px-4 py-8 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold mb-2">Trip Planner</h1>
        <p className="text-muted-foreground mb-8">
          Build your itinerary by adding flights, hotels, and activities
        </p>

        {items.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Plus className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Start building your trip</h3>
              <p className="text-muted-foreground mb-6">
                Add flights, hotels, and car rentals from our search pages to build
                your perfect itinerary
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                <Link href="/flights">
                  <Button variant="outline" className="gap-2">
                    <Plane className="h-4 w-4" />
                    Search Flights
                  </Button>
                </Link>
                <Link href="/hotels">
                  <Button variant="outline" className="gap-2">
                    <Hotel className="h-4 w-4" />
                    Find Hotels
                  </Button>
                </Link>
                <Link href="/cars">
                  <Button variant="outline" className="gap-2">
                    <Car className="h-4 w-4" />
                    Rent a Car
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        ) : (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-semibold text-lg">Your itinerary</h2>
              <Button variant="outline" size="sm" onClick={clearTrip}>
                Clear all
              </Button>
            </div>
            <div className="space-y-4">
              {items.map((item) => (
                <TripItemCard
                  key={item.id}
                  item={item}
                  onRemove={() => removeItem(item.id)}
                />
              ))}
            </div>
            <div className="mt-8 p-4 rounded-lg bg-muted/50">
              <p className="text-sm text-muted-foreground">
                Total estimate:{" "}
                <span className="font-semibold text-foreground">
                  {formatPrice(
                    items.reduce((sum, i) => {
                      const d = i.data as { price?: number; pricePerNight?: number; pricePerDay?: number };
                      return sum + (d.price ?? d.pricePerNight ?? d.pricePerDay ?? 0);
                    }, 0)
                  )}
                </span>
              </p>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
