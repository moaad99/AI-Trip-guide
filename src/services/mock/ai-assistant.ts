import type { ChatMessage } from "@/types";

const RECOMMENDATIONS: Record<string, string[]> = {
  "barcelona": [
    "**5-Day Barcelona Itinerary:**\n\nDay 1: Explore La Rambla, Gothic Quarter, and enjoy tapas\nDay 2: Visit Sagrada Familia and Park Güell\nDay 3: Beach day at Barceloneta\nDay 4: Day trip to Montserrat\nDay 5: Shopping and last-minute sights\n\n**Estimated budget:** $800-1,200 per person\n**Best hotels:** Grand Plaza Hotel, Urban Boutique Hotel",
  ],
  "thailand": [
    "**Best Beaches in Thailand:**\n\n1. **Railay Beach** - Stunning limestone cliffs, perfect for rock climbing\n2. **Maya Bay** (Phi Phi) - Famous from The Beach movie\n3. **Koh Lipe** - Crystal clear waters, snorkeling paradise\n4. **Kata Beach, Phuket** - Great for surfing\n5. **White Sand Beach, Koh Chang** - Peaceful and family-friendly\n\n**Best time to visit:** November - March (dry season)\n**Estimated cost:** $500-1,500 for 2 weeks",
  ],
  "default": [
    "I'd be happy to help plan your trip! Try asking:\n- \"Plan a 5-day trip to Barcelona\"\n- \"What are the best beaches in Thailand?\"\n- \"Recommend hotels in Paris under $200/night\"\n- \"Best time to visit Tokyo\"",
  ],
};

export async function getAIResponse(
  message: string,
  _history: ChatMessage[]
): Promise<string> {
  await new Promise((r) => setTimeout(r, 800 + Math.random() * 700));

  const lower = message.toLowerCase();

  if (lower.includes("barcelona") || lower.includes("5-day") || lower.includes("5 day")) {
    return RECOMMENDATIONS.barcelona[0];
  }
  if (
    lower.includes("thailand") ||
    lower.includes("beach") ||
    lower.includes("beaches")
  ) {
    return RECOMMENDATIONS.thailand[0];
  }
  if (lower.includes("paris") && (lower.includes("hotel") || lower.includes("stay"))) {
    return "**Paris Hotels under $200/night:**\n\n1. **Hôtel des Grandes Écoles** - Charming, $120/night\n2. **Hôtel Henri IV** - Central location, $95/night\n3. **Le Marais Boutique** - Stylish, $180/night\n\nAll are in central Paris with excellent reviews.";
  }
  if (lower.includes("tokyo") && (lower.includes("best time") || lower.includes("when"))) {
    return "**Best time to visit Tokyo:**\n\n- **Spring (March-May):** Cherry blossoms! Peak season.\n- **Fall (September-November):** Mild weather, autumn colors.\n- **Winter (December-February):** Fewer tourists, great for skiing nearby.\n\nAvoid: June (rainy), August (very hot & humid)";
  }

  return RECOMMENDATIONS.default[0];
}
