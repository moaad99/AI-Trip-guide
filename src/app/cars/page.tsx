"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Car as CarIcon, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { searchCars } from "@/services/mock/cars";
import { formatPrice } from "@/lib/utils";
import { useToastStore } from "@/hooks/use-toast";
import { useTripStore } from "@/store/trip-store";

export default function CarsPage() {
  const [pickupLocation, setPickupLocation] = useState("Barcelona");
  const [pickupDate, setPickupDate] = useState("2025-04-15");
  const [dropoffDate, setDropoffDate] = useState("2025-04-22");
  const addToast = useToastStore((s) => s.addToast);
  const addItem = useTripStore((s) => s.addItem);

  const { data: cars, isLoading } = useQuery({
    queryKey: ["cars", pickupLocation, pickupDate, dropoffDate],
    queryFn: () =>
      searchCars({
        pickupLocation,
        pickupDate,
        dropoffDate,
      }),
  });

  const handleBook = (car: NonNullable<typeof cars>[0]) => {
    addItem({
      id: `car-${car.id}-${Date.now()}`,
      type: "car",
      data: car,
      date: pickupDate,
      order: 0,
    });
    addToast({
      title: "Added to trip",
      description: "Car rental added to your trip planner",
      variant: "success",
    });
  };

  return (
    <div className="container px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold mb-2">Rental Cars</h1>
        <p className="text-muted-foreground mb-8">
          Find the perfect car for your journey
        </p>

        <Card className="p-6 mb-8">
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">
                Pickup location
              </label>
              <Input
                placeholder="City or airport"
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">
                Pickup date
              </label>
              <Input
                type="date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">
                Drop-off date
              </label>
              <Input
                type="date"
                value={dropoffDate}
                onChange={(e) => setDropoffDate(e.target.value)}
              />
            </div>
          </div>
          <Button className="mt-4">Search Cars</Button>
        </Card>

        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i}>
                <Skeleton className="aspect-video rounded-t-xl" />
                <CardContent className="p-4">
                  <Skeleton className="h-6 w-2/3 mb-2" />
                  <Skeleton className="h-4 w-1/2" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars?.map((car, i) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={car.image}
                      alt={`${car.brand} ${car.model}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg">
                      {car.brand} {car.model}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                      <Users className="h-4 w-4" />
                      {car.seats} seats • {car.transmission}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {car.pickupLocation}
                    </p>
                    <div className="flex justify-between items-center mt-4">
                      <div>
                        <span className="text-2xl font-bold">
                          {formatPrice(car.pricePerDay)}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          /day
                        </span>
                      </div>
                      <Button onClick={() => handleBook(car)}>Book</Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
