import type { Flight, FlightSearchParams } from "@/types";

const AIRLINES = [
  { name: "SkyWings", logo: "✈️" },
  { name: "GlobalAir", logo: "🛫" },
  { name: "Pacific Express", logo: "✈️" },
  { name: "EuroFly", logo: "🛫" },
  { name: "Star Airlines", logo: "✈️" },
];

function randomFlight(params: FlightSearchParams, index: number): Flight {
  const airline = AIRLINES[index % AIRLINES.length];
  const basePrice = params.class === "business" ? 800 : 250;
  const price = basePrice * params.passengers * (1 + Math.random() * 0.5);
  const duration = 2 + Math.floor(Math.random() * 10);
  const stops = Math.random() > 0.6 ? 1 : 0;

  return {
    id: `flight-${Date.now()}-${index}`,
    airline: airline.name,
    airlineLogo: airline.logo,
    departureCity: params.departure,
    departureCode: params.departure.slice(0, 3).toUpperCase(),
    arrivalCity: params.destination,
    arrivalCode: params.destination.slice(0, 3).toUpperCase(),
    departureTime: `${6 + index * 2}:${index % 2 === 0 ? "00" : "30"} AM`,
    arrivalTime: `${6 + index * 2 + duration}:${index % 2 === 0 ? "45" : "15"} ${index * 2 + duration >= 12 ? "PM" : "AM"}`,
    duration: `${duration}h ${stops === 0 ? "direct" : stops + " stop(s)"}`,
    stops,
    price: Math.round(price),
    class: params.class,
  };
}

export async function searchFlights(params: FlightSearchParams): Promise<Flight[]> {
  await new Promise((r) => setTimeout(r, 800));

  const flights: Flight[] = [];
  const count = 8 + Math.floor(Math.random() * 5);

  for (let i = 0; i < count; i++) {
    flights.push(randomFlight(params, i));
  }

  return flights.sort((a, b) => a.price - b.price);
}
