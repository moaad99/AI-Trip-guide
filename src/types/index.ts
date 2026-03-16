export interface Destination {
  id: string;
  name: string;
  country: string;
  city: string;
  image: string;
  description: string;
  priceEstimate: { min: number; max: number };
  popularityScore: number;
  themes: string[];
  landmarks?: string[];
}

export interface Flight {
  id: string;
  airline: string;
  airlineLogo: string;
  departureCity: string;
  departureCode: string;
  arrivalCity: string;
  arrivalCode: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  price: number;
  class: "economy" | "business";
}

export interface FlightSearchParams {
  departure: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  passengers: number;
  class: "economy" | "business";
}

export interface Hotel {
  id: string;
  name: string;
  image: string;
  images: string[];
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  amenities: string[];
  location: { lat: number; lng: number };
  address: string;
  distanceFromCenter: number;
  starRating: number;
}

export interface Car {
  id: string;
  brand: string;
  model: string;
  image: string;
  seats: number;
  transmission: string;
  pricePerDay: number;
  pickupLocation: string;
}

export interface TripItem {
  id: string;
  type: "flight" | "hotel" | "activity" | "car";
  data: Flight | Hotel | Car | Activity;
  date: string;
  order: number;
}

export interface Activity {
  id: string;
  name: string;
  type: string;
  image: string;
  price: number;
  duration: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  preferences?: UserPreferences;
}

export interface UserPreferences {
  budget: "budget" | "moderate" | "luxury";
  interests: string[];
  travelHistory: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}
