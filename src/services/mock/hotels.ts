import type { Hotel } from "@/types";

const HOTEL_IMAGES = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800",
  "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800",
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
];

const HOTELS: Hotel[] = [
  {
    id: "h1",
    name: "Grand Plaza Hotel",
    image: HOTEL_IMAGES[0],
    images: HOTEL_IMAGES,
    rating: 4.8,
    reviewCount: 1243,
    pricePerNight: 189,
    amenities: ["WiFi", "Pool", "Spa", "Restaurant", "Gym"],
    location: { lat: 41.3851, lng: 2.1734 },
    address: "Plaza Catalunya 1",
    distanceFromCenter: 0.2,
    starRating: 5,
  },
  {
    id: "h2",
    name: "Seaside Resort & Spa",
    image: HOTEL_IMAGES[1],
    images: HOTEL_IMAGES,
    rating: 4.6,
    reviewCount: 892,
    pricePerNight: 245,
    amenities: ["WiFi", "Pool", "Spa", "Beach Access", "Restaurant"],
    location: { lat: 41.3784, lng: 2.1926 },
    address: "Beach Road 45",
    distanceFromCenter: 3.5,
    starRating: 5,
  },
  {
    id: "h3",
    name: "Urban Boutique Hotel",
    image: HOTEL_IMAGES[2],
    images: HOTEL_IMAGES,
    rating: 4.4,
    reviewCount: 567,
    pricePerNight: 125,
    amenities: ["WiFi", "Restaurant", "Bar"],
    location: { lat: 41.3926, lng: 2.1642 },
    address: "Rambla 78",
    distanceFromCenter: 0.8,
    starRating: 4,
  },
  {
    id: "h4",
    name: "Mountain View Lodge",
    image: HOTEL_IMAGES[3],
    images: HOTEL_IMAGES,
    rating: 4.9,
    reviewCount: 432,
    pricePerNight: 320,
    amenities: ["WiFi", "Pool", "Spa", "Restaurant", "Gym", "Parking"],
    location: { lat: 41.4102, lng: 2.1521 },
    address: "Hill Street 12",
    distanceFromCenter: 5.2,
    starRating: 5,
  },
  {
    id: "h5",
    name: "Budget Stay Inn",
    image: HOTEL_IMAGES[4],
    images: HOTEL_IMAGES,
    rating: 4.2,
    reviewCount: 2103,
    pricePerNight: 65,
    amenities: ["WiFi", "Parking"],
    location: { lat: 41.3654, lng: 2.1789 },
    address: "Industrial Zone 5",
    distanceFromCenter: 4.1,
    starRating: 3,
  },
  {
    id: "h6",
    name: "Luxury Palace Hotel",
    image: HOTEL_IMAGES[0],
    images: HOTEL_IMAGES,
    rating: 4.95,
    reviewCount: 756,
    pricePerNight: 450,
    amenities: ["WiFi", "Pool", "Spa", "Restaurant", "Gym", "Concierge", "Valet"],
    location: { lat: 41.3874, lng: 2.1699 },
    address: "Passeig de Gracia 92",
    distanceFromCenter: 0.5,
    starRating: 5,
  },
];

export interface HotelSearchParams {
  location?: string;
  checkIn?: string;
  checkOut?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  maxDistance?: number;
  amenities?: string[];
}

export async function searchHotels(params: HotelSearchParams): Promise<Hotel[]> {
  await new Promise((r) => setTimeout(r, 700));

  let results = [...HOTELS];

  if (params.minPrice !== undefined) {
    results = results.filter((h) => h.pricePerNight >= params.minPrice!);
  }
  if (params.maxPrice !== undefined) {
    results = results.filter((h) => h.pricePerNight <= params.maxPrice!);
  }
  if (params.minRating !== undefined) {
    results = results.filter((h) => h.starRating >= params.minRating!);
  }
  if (params.maxDistance !== undefined) {
    results = results.filter((h) => h.distanceFromCenter <= params.maxDistance!);
  }
  if (params.amenities?.length) {
    results = results.filter((h) =>
      params.amenities!.every((a) => h.amenities.includes(a))
    );
  }

  return results.sort((a, b) => a.pricePerNight - b.pricePerNight);
}
