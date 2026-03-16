"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Star, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { searchHotels } from "@/services/mock/hotels";
import { formatPrice } from "@/lib/utils";

const AMENITIES = ["WiFi", "Pool", "Spa", "Restaurant", "Gym", "Parking"];

export default function HotelsPage() {
  const [location, setLocation] = useState("Barcelona");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRating, setMinRating] = useState<number | "">("");
  const [amenities, setAmenities] = useState<string[]>([]);

  const { data: hotels, isLoading } = useQuery({
    queryKey: ["hotels", location, minPrice, maxPrice, minRating, amenities],
    queryFn: () =>
      searchHotels({
        location,
        minPrice: minPrice ? parseInt(minPrice) : undefined,
        maxPrice: maxPrice ? parseInt(maxPrice) : undefined,
        minRating: minRating ? Number(minRating) : undefined,
        amenities: amenities.length ? amenities : undefined,
      }),
  });

  const toggleAmenity = (a: string) => {
    setAmenities((prev) =>
      prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]
    );
  };

  return (
    <div className="container px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold mb-2">Find Hotels</h1>
        <p className="text-muted-foreground mb-8">
          Discover the perfect stay for your trip
        </p>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-64 shrink-0 space-y-6">
            <div>
              <label className="text-sm font-medium mb-2 block">Location</label>
              <Input
                placeholder="City or area"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Price range</label>
              <div className="flex gap-2">
                <Input
                  type="number"
                  placeholder="Min"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                />
                <Input
                  type="number"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Star rating</label>
              <div className="flex gap-2">
                {[3, 4, 5].map((r) => (
                  <Button
                    key={r}
                    variant={minRating === r ? "default" : "outline"}
                    size="sm"
                    onClick={() => setMinRating(minRating === r ? "" : r)}
                  >
                    {r}+
                  </Button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Amenities</label>
              <div className="flex flex-wrap gap-2">
                {AMENITIES.map((a) => (
                  <Button
                    key={a}
                    variant={amenities.includes(a) ? "default" : "outline"}
                    size="sm"
                    onClick={() => toggleAmenity(a)}
                  >
                    {a}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1">
            {isLoading ? (
              <div className="grid sm:grid-cols-2 gap-6">
                {[...Array(4)].map((_, i) => (
                  <Card key={i}>
                    <Skeleton className="aspect-[4/3] rounded-t-xl" />
                    <CardContent className="p-4">
                      <Skeleton className="h-6 w-2/3 mb-2" />
                      <Skeleton className="h-4 w-1/2" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-6">
                {hotels?.map((hotel, i) => (
                  <motion.div
                    key={hotel.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={hotel.image}
                          alt={hotel.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/60 text-white px-2 py-1 rounded-full text-sm">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          {hotel.starRating}
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-lg">{hotel.name}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          {hotel.rating} ({hotel.reviewCount} reviews)
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                          <MapPin className="h-4 w-4" />
                          {hotel.distanceFromCenter} km from center
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {hotel.amenities.slice(0, 3).map((a) => (
                            <span
                              key={a}
                              className="text-xs px-2 py-0.5 rounded bg-muted"
                            >
                              {a}
                            </span>
                          ))}
                        </div>
                        <div className="flex justify-between items-center mt-4">
                          <div>
                            <span className="text-2xl font-bold">
                              {formatPrice(hotel.pricePerNight)}
                            </span>
                            <span className="text-sm text-muted-foreground">
                              /night
                            </span>
                          </div>
                          <Button>View</Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
