import type { Car } from "@/types";

const CARS: Car[] = [
  {
    id: "c1",
    brand: "Toyota",
    model: "Corolla",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400",
    seats: 5,
    transmission: "Automatic",
    pricePerDay: 45,
    pickupLocation: "Barcelona Airport",
  },
  {
    id: "c2",
    brand: "BMW",
    model: "3 Series",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400",
    seats: 5,
    transmission: "Automatic",
    pricePerDay: 95,
    pickupLocation: "Barcelona Airport",
  },
  {
    id: "c3",
    brand: "Mercedes",
    model: "E-Class",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400",
    seats: 5,
    transmission: "Automatic",
    pricePerDay: 120,
    pickupLocation: "Barcelona Center",
  },
  {
    id: "c4",
    brand: "Volkswagen",
    model: "Golf",
    image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=400",
    seats: 5,
    transmission: "Manual",
    pricePerDay: 38,
    pickupLocation: "Barcelona Airport",
  },
  {
    id: "c5",
    brand: "Audi",
    model: "A4",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400",
    seats: 5,
    transmission: "Automatic",
    pricePerDay: 85,
    pickupLocation: "Barcelona Center",
  },
  {
    id: "c6",
    brand: "Ford",
    model: "Explorer",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400",
    seats: 7,
    transmission: "Automatic",
    pricePerDay: 110,
    pickupLocation: "Barcelona Airport",
  },
];

export interface CarSearchParams {
  pickupLocation?: string;
  pickupDate?: string;
  dropoffDate?: string;
}

export async function searchCars(params: CarSearchParams): Promise<Car[]> {
  await new Promise((r) => setTimeout(r, 500));

  let results = [...CARS];

  if (params.pickupLocation) {
    results = results.filter((c) =>
      c.pickupLocation.toLowerCase().includes(params.pickupLocation!.toLowerCase())
    );
  }

  return results;
}
