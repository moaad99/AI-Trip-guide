"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { MapPin, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getDestinationById } from "@/services/mock/destinations";
import { formatPrice } from "@/lib/utils";

export default function DestinationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data: destination, isLoading } = useQuery({
    queryKey: ["destination", id],
    queryFn: () => getDestinationById(id),
  });

  if (isLoading || !destination) {
    return (
      <div className="container px-4 py-8">
        <div className="animate-pulse">
          <div className="h-64 bg-muted rounded-xl mb-6" />
          <div className="h-8 bg-muted rounded w-1/3 mb-4" />
          <div className="h-4 bg-muted rounded w-2/3" />
        </div>
      </div>
    );
  }

  return (
    <div className="container px-4 py-8">
      <Link href="/destinations" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4" />
        Back to destinations
      </Link>

      <div className="relative aspect-video rounded-xl overflow-hidden mb-8">
        <Image
          src={destination.image}
          alt={destination.name}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6 text-white">
          <h1 className="text-4xl font-bold">{destination.name}</h1>
          <p className="flex items-center gap-2 mt-2">
            <MapPin className="h-5 w-5" />
            {destination.city}, {destination.country}
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold mb-4">About</h2>
          <p className="text-muted-foreground">{destination.description}</p>
          {destination.landmarks && destination.landmarks.length > 0 && (
            <>
              <h3 className="text-lg font-semibold mt-6 mb-2">Landmarks</h3>
              <ul className="list-disc list-inside text-muted-foreground">
                {destination.landmarks.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </>
          )}
          <div className="flex flex-wrap gap-2 mt-6">
            {destination.themes.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className="rounded-xl border p-6 sticky top-24">
            <h3 className="font-semibold mb-4">Price Estimate</h3>
            <p className="text-2xl font-bold">
              {formatPrice(destination.priceEstimate.min)} -{" "}
              {formatPrice(destination.priceEstimate.max)}
            </p>
            <p className="text-sm text-muted-foreground mt-1">per person</p>
            <div className="mt-6 space-y-2">
              <Link href="/flights">
                <Button className="w-full">Search Flights</Button>
              </Link>
              <Link href="/hotels">
                <Button variant="outline" className="w-full">
                  Find Hotels
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
