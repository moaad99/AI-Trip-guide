# AI Trip Guide

A modern AI-powered travel platform built with Next.js, TypeScript, and a premium UI inspired by Airbnb, Booking.com, and Expedia.

![AI Trip Guide](https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200)

## Features

- **Smart Destination Search** - Search by country, city, landmarks, or travel themes (beach, adventure, culture, etc.)
- **Flight Booking** - Professional flight search with departure, destination, dates, passengers, and class
- **Hotel Discovery** - Browse hotels with filters for price, star rating, amenities, and distance
- **Car Rental** - Search and book rental cars by location and dates
- **AI Travel Assistant** - Chat with an AI that suggests destinations, hotels, and travel tips
- **Trip Planner** - Build your itinerary by adding flights, hotels, and cars
- **Travel Inspiration** - Explore trending destinations with images and best time to visit
- **Interactive Map** - Mapbox integration for exploring hotels, attractions, and rentals
- **User Dashboard** - View bookings, saved trips, and personalized recommendations
- **Dark/Light Mode** - Full theme support with smooth transitions

## Tech Stack

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **State:** Zustand (with persist)
- **Data Fetching:** TanStack Query
- **Animations:** Framer Motion
- **Maps:** Mapbox GL (optional)
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Add your Mapbox token to .env.local (optional, for map feature)
# NEXT_PUBLIC_MAPBOX_TOKEN=your_token_here
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Landing page
│   ├── destinations/       # Destination search & detail
│   ├── flights/            # Flight booking
│   ├── hotels/             # Hotel discovery
│   ├── cars/               # Car rental
│   ├── assistant/          # AI chat assistant
│   ├── planner/            # Trip planner
│   ├── inspiration/       # Travel inspiration
│   ├── map/                # Interactive map
│   └── dashboard/          # User dashboard
├── components/
│   ├── ui/                 # Reusable UI components
│   └── layout/             # Header, Footer, Toaster
├── features/               # Feature-specific components
├── services/mock/          # Mock API services
├── hooks/                  # Custom hooks
├── store/                  # Zustand stores
├── types/                  # TypeScript types
└── lib/                    # Utilities
```

## Mock Data

All APIs use mock data - no backend required. The AI assistant simulates responses based on common travel queries like:

- "Plan a 5-day trip to Barcelona"
- "What are the best beaches in Thailand?"
- "Recommend hotels in Paris under $200/night"
- "Best time to visit Tokyo"

## Mapbox Setup

For the interactive map feature:

1. Create a free account at [mapbox.com](https://mapbox.com)
2. Get your access token from the dashboard
3. Add to `.env.local`:
   ```
   NEXT_PUBLIC_MAPBOX_TOKEN=pk.your_token_here
   ```

Without a token, the map page shows a helpful setup message.

## License

MIT
