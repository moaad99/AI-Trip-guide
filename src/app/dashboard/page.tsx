"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import {
  Plane,
  Hotel,
  Calendar,
  MapPin,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useUserStore } from "@/store/user-store";
import { useTripStore } from "@/store/trip-store";
import { getPersonalizedRecommendations } from "@/services/mock/recommendations";
import { formatPrice } from "@/lib/utils";

export default function DashboardPage() {
  const { user, isLoggedIn } = useUserStore();
  const { items } = useTripStore();

  const { data: recommendations } = useQuery({
    queryKey: ["recommendations", user?.preferences],
    queryFn: () =>
      getPersonalizedRecommendations(user?.preferences as { budget?: string; interests?: string[] }),
    enabled: isLoggedIn,
  });

  if (!isLoggedIn) {
    return (
      <div className="container px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto text-center"
        >
          <h1 className="text-3xl font-bold mb-4">Welcome to AI Trip Guide</h1>
          <p className="text-muted-foreground mb-8">
            Sign in to access your dashboard, view bookings, and get personalized
            recommendations
          </p>
          <Button onClick={() => useUserStore.getState().loginDemo()} size="lg">
            Demo Login
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            Welcome back, {user?.name?.split(" ")[0]}
          </h1>
          <p className="text-muted-foreground mt-1">
            Here&apos;s your travel overview
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <h2 className="font-semibold text-lg flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Your Trip Planner
                </h2>
              </CardHeader>
              <CardContent>
                {items.length > 0 ? (
                  <div className="space-y-3">
                    {items.slice(0, 3).map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                      >
                        <span className="font-medium capitalize">{item.type}</span>
                        <span className="text-sm text-muted-foreground">
                          {new Date(item.date).toLocaleDateString()}
                        </span>
                      </div>
                    ))}
                    <Link href="/planner">
                      <Button variant="outline" className="w-full mt-2">
                        View full itinerary
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground mb-4">
                      No trips planned yet
                    </p>
                    <Link href="/planner">
                      <Button>Start planning</Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="font-semibold text-lg flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  Recommended for you
                </h2>
                <p className="text-sm text-muted-foreground">
                  Based on your preferences
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  {recommendations?.slice(0, 4).map((dest) => (
                    <Link
                      key={dest.id}
                      href={`/destinations/${dest.id}`}
                      className="block p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                    >
                      <h3 className="font-medium">{dest.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {formatPrice(dest.priceEstimate.min)} -{" "}
                        {formatPrice(dest.priceEstimate.max)}
                      </p>
                    </Link>
                  ))}
                </div>
                <Link href="/inspiration" className="block mt-4">
                  <Button variant="outline" className="w-full">
                    Explore more
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <h2 className="font-semibold text-lg">Quick actions</h2>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/flights">
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Plane className="h-4 w-4" />
                    Search flights
                  </Button>
                </Link>
                <Link href="/hotels">
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Hotel className="h-4 w-4" />
                    Find hotels
                  </Button>
                </Link>
                <Link href="/assistant">
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Sparkles className="h-4 w-4" />
                    AI Assistant
                  </Button>
                </Link>
                <Link href="/map">
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <MapPin className="h-4 w-4" />
                    Explore map
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="font-semibold text-lg">Profile</h2>
              </CardHeader>
              <CardContent>
                <p className="font-medium">{user?.name}</p>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
                {user?.preferences && (
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-sm font-medium">Preferences</p>
                    <p className="text-sm text-muted-foreground capitalize">
                      Budget: {user.preferences.budget}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Interests: {user.preferences.interests?.join(", ")}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
