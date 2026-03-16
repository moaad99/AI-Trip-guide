import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "@/types";

interface UserState {
  user: User | null;
  isLoggedIn: boolean;
  login: (user: User) => void;
  logout: () => void;
  loginDemo: () => void;
}

const MOCK_USER: User = {
  id: "1",
  name: "Alex Traveler",
  email: "alex@example.com",
  avatar: undefined,
  preferences: {
    budget: "moderate",
    interests: ["beach", "culture", "adventure"],
    travelHistory: ["Barcelona", "Paris", "Bali"],
  },
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      isLoggedIn: false,
      login: (user) => set({ user, isLoggedIn: true }),
      logout: () => set({ user: null, isLoggedIn: false }),
      loginDemo: () => set({ user: MOCK_USER, isLoggedIn: true }),
    }),
    { name: "ai-trip-guide-user" }
  )
);
