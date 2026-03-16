import type { Destination } from "@/types";

const DESTINATIONS: Destination[] = [
  {
    id: "1",
    name: "Barcelona",
    country: "Spain",
    city: "Barcelona",
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800",
    description: "Vibrant city with stunning architecture and beaches",
    priceEstimate: { min: 800, max: 2500 },
    popularityScore: 95,
    themes: ["beach", "culture", "nightlife"],
    landmarks: ["Sagrada Familia", "Park Güell", "La Rambla"],
  },
  {
    id: "2",
    name: "Bali",
    country: "Indonesia",
    city: "Bali",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
    description: "Island paradise with temples and rice terraces",
    priceEstimate: { min: 600, max: 1800 },
    popularityScore: 98,
    themes: ["beach", "adventure", "wellness"],
    landmarks: ["Ubud", "Tanah Lot", "Uluwatu Temple"],
  },
  {
    id: "3",
    name: "Tokyo",
    country: "Japan",
    city: "Tokyo",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800",
    description: "Modern metropolis blending tradition and innovation",
    priceEstimate: { min: 1200, max: 3500 },
    popularityScore: 92,
    themes: ["culture", "nightlife", "adventure"],
    landmarks: ["Shibuya", "Senso-ji", "Tokyo Tower"],
  },
  {
    id: "4",
    name: "Paris",
    country: "France",
    city: "Paris",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
    description: "City of lights, art, and romance",
    priceEstimate: { min: 1000, max: 3000 },
    popularityScore: 96,
    themes: ["culture", "romance", "nightlife"],
    landmarks: ["Eiffel Tower", "Louvre", "Notre-Dame"],
  },
  {
    id: "5",
    name: "Thailand Beaches",
    country: "Thailand",
    city: "Phuket",
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800",
    description: "Crystal clear waters and pristine beaches",
    priceEstimate: { min: 500, max: 1500 },
    popularityScore: 94,
    themes: ["beach", "adventure", "nightlife"],
    landmarks: ["Phi Phi Islands", "Phang Nga Bay", "Patong Beach"],
  },
  {
    id: "6",
    name: "New York",
    country: "USA",
    city: "New York",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800",
    description: "The city that never sleeps",
    priceEstimate: { min: 900, max: 2800 },
    popularityScore: 91,
    themes: ["culture", "nightlife", "adventure"],
    landmarks: ["Statue of Liberty", "Central Park", "Times Square"],
  },
  {
    id: "7",
    name: "Dubai",
    country: "UAE",
    city: "Dubai",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800",
    description: "Luxury and modern architecture",
    priceEstimate: { min: 1500, max: 5000 },
    popularityScore: 89,
    themes: ["luxury", "adventure", "nightlife"],
    landmarks: ["Burj Khalifa", "Palm Jumeirah", "Dubai Mall"],
  },
  {
    id: "8",
    name: "Santorini",
    country: "Greece",
    city: "Santorini",
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800",
    description: "Stunning sunsets and white-washed buildings",
    priceEstimate: { min: 1100, max: 3200 },
    popularityScore: 97,
    themes: ["beach", "romance", "culture"],
    landmarks: ["Oia", "Fira", "Red Beach"],
  },
];

export async function searchDestinations(params: {
  query?: string;
  country?: string;
  city?: string;
  theme?: string;
}): Promise<Destination[]> {
  await new Promise((r) => setTimeout(r, 600));

  let results = [...DESTINATIONS];

  if (params.query) {
    const q = params.query.toLowerCase();
    results = results.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q) ||
        d.city.toLowerCase().includes(q) ||
        d.themes.some((t) => t.includes(q)) ||
        d.landmarks?.some((l) => l.toLowerCase().includes(q))
    );
  }
  if (params.country) {
    results = results.filter(
      (d) => d.country.toLowerCase() === params.country!.toLowerCase()
    );
  }
  if (params.city) {
    results = results.filter(
      (d) => d.city.toLowerCase().includes(params.city!.toLowerCase())
    );
  }
  if (params.theme) {
    results = results.filter((d) =>
      d.themes.some((t) => t.toLowerCase().includes(params.theme!.toLowerCase()))
    );
  }

  return results.sort((a, b) => b.popularityScore - a.popularityScore);
}

export async function getDestinationById(id: string): Promise<Destination | null> {
  await new Promise((r) => setTimeout(r, 300));
  return DESTINATIONS.find((d) => d.id === id) ?? null;
}
