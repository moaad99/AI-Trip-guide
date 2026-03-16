import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { TripItem } from "@/types";

interface TripState {
  items: TripItem[];
  addItem: (item: TripItem) => void;
  removeItem: (id: string) => void;
  clearTrip: () => void;
}

export const useTripStore = create<TripState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) =>
        set((state) => ({
          items: [...state.items, item].sort(
            (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
          ),
        })),
      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        })),
      clearTrip: () => set({ items: [] }),
    }),
    { name: "ai-trip-guide-trip" }
  )
);
