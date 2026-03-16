"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Plane, Users, Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { searchFlights } from "@/services/mock/flights";
import { formatPrice } from "@/lib/utils";

export default function FlightsPage() {
  const [departure, setDeparture] = useState("New York");
  const [destination, setDestination] = useState("Barcelona");
  const [departureDate, setDepartureDate] = useState("2025-04-15");
  const [returnDate, setReturnDate] = useState("2025-04-22");
  const [passengers, setPassengers] = useState(1);
  const [flightClass, setFlightClass] = useState<"economy" | "business">("economy");
  const [searched, setSearched] = useState(false);

  const { data: flights, isLoading } = useQuery({
    queryKey: [
      "flights",
      departure,
      destination,
      departureDate,
      returnDate,
      passengers,
      flightClass,
    ],
    queryFn: () =>
      searchFlights({
        departure,
        destination,
        departureDate,
        returnDate,
        passengers,
        class: flightClass,
      }),
    enabled: searched,
  });

  const handleSearch = () => setSearched(true);

  return (
    <div className="container px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold mb-2">Search Flights</h1>
        <p className="text-muted-foreground mb-8">
          Find the best flight deals for your next trip
        </p>

        <Card className="p-6 mb-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">From</label>
              <Input
                placeholder="Departure city"
                value={departure}
                onChange={(e) => setDeparture(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">To</label>
              <Input
                placeholder="Destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Departure</label>
              <Input
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Return</label>
              <Input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Passengers</label>
              <Input
                type="number"
                min={1}
                max={9}
                value={passengers}
                onChange={(e) => setPassengers(parseInt(e.target.value) || 1)}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Class</label>
              <div className="flex gap-2">
                <Button
                  variant={flightClass === "economy" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFlightClass("economy")}
                >
                  Economy
                </Button>
                <Button
                  variant={flightClass === "business" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFlightClass("business")}
                >
                  Business
                </Button>
              </div>
            </div>
          </div>
          <Button className="mt-6 w-full sm:w-auto" onClick={handleSearch}>
            Search Flights
          </Button>
        </Card>

        {searched && (
          <>
            {isLoading ? (
              <div className="space-y-4">
                {[...Array(4)].map((_, i) => (
                  <Card key={i}>
                    <CardContent className="p-6">
                      <Skeleton className="h-6 w-1/3 mb-4" />
                      <Skeleton className="h-4 w-full mb-2" />
                      <Skeleton className="h-4 w-2/3" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {flights?.map((flight, i) => (
                  <motion.div
                    key={flight.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Card className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <div className="text-2xl">{flight.airlineLogo}</div>
                            <div>
                              <p className="font-semibold">{flight.airline}</p>
                              <p className="text-sm text-muted-foreground">
                                {flight.departureCode} → {flight.arrivalCode}
                              </p>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-6">
                            <div>
                              <p className="text-sm text-muted-foreground">Departure</p>
                              <p className="font-medium">{flight.departureTime}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Duration</p>
                              <p className="font-medium">{flight.duration}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Arrival</p>
                              <p className="font-medium">{flight.arrivalTime}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <p className="text-2xl font-bold">
                              {formatPrice(flight.price)}
                            </p>
                            <Button>Select</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </>
        )}

        {!searched && (
          <div className="text-center py-16 text-muted-foreground">
            <Plane className="h-16 w-16 mx-auto mb-4 opacity-50" />
            <p>Enter your search criteria and click Search Flights</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
