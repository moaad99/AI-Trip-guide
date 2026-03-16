import type { Destination } from "@/types";

const TRENDING: (Destination & { bestTimeToVisit: string })[] = [
  {
    id: "1",
    name: "Barcelona",
    country: "Spain",
    city: "Barcelona",
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800",
    description: "Vibrant city with stunning architecture",
    priceEstimate: { min: 800, max: 2500 },
    popularityScore: 95,
    themes: ["beach", "culture", "nightlife"],
    bestTimeToVisit: "April - June, September - October",
  },
  {
    id: "2",
    name: "Bali",
    country: "Indonesia",
    city: "Bali",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
    description: "Island paradise",
    priceEstimate: { min: 600, max: 1800 },
    popularityScore: 98,
    themes: ["beach", "adventure"],
    bestTimeToVisit: "April - October",
  },
  {
    id: "5",
    name: "Thailand Beaches",
    country: "Thailand",
    city: "Phuket",
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800",
    description: "Crystal clear waters",
    priceEstimate: { min: 500, max: 1500 },
    popularityScore: 94,
    themes: ["beach", "adventure"],
    bestTimeToVisit: "November - March",
  },
  {
    id: "8",
    name: "Santorini",
    country: "Greece",
    city: "Santorini",
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800",
    description: "Stunning sunsets",
    priceEstimate: { min: 1100, max: 3200 },
    popularityScore: 97,
    themes: ["beach", "romance"],
    bestTimeToVisit: "April - June, September - October",
  },
];

export async function getPersonalizedRecommendations(
  _preferences?: { budget?: string; interests?: string[] }
): Promise<(Destination & { bestTimeToVisit: string })[]> {
  await new Promise((r) => setTimeout(r, 500));
  return TRENDING;
}

export async function getTrendingDestinations(): Promise<
  (Destination & { bestTimeToVisit: string })[]
> {
  await new Promise((r) => setTimeout(r, 400));
  return TRENDING;
}
