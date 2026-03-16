"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Plane,
  MapPin,
  Hotel,
  Car,
  Sparkles,
  ArrowRight,
  Shield,
  Zap,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { getTrendingDestinations } from "@/services/mock/recommendations";
import { formatPrice } from "@/lib/utils";

const features = [
  {
    icon: MapPin,
    title: "Smart Search",
    description: "Search by country, city, landmarks, or travel themes",
  },
  {
    icon: Sparkles,
    title: "AI Recommendations",
    description: "Personalized suggestions based on your preferences",
  },
  {
    icon: Zap,
    title: "Instant Booking",
    description: "Book flights, hotels, and cars in one place",
  },
  {
    icon: Globe,
    title: "Global Coverage",
    description: "Explore destinations worldwide with real-time data",
  },
];

const quickLinks = [
  { href: "/flights", label: "Flights", icon: Plane },
  { href: "/hotels", label: "Hotels", icon: Hotel },
  { href: "/cars", label: "Cars", icon: Car },
  { href: "/destinations", label: "Destinations", icon: MapPin },
];

export default function HomePage() {
  const { data: trending } = useQuery({
    queryKey: ["trending"],
    queryFn: getTrendingDestinations,
  });

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920"
            alt="Travel"
            fill
            className="object-cover opacity-40 dark:opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>
        <div className="container relative z-10 px-4 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Your AI-Powered
              <span className="text-primary block">Travel Companion</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              Discover stunning destinations, book flights and hotels, and get
              personalized recommendations—all powered by AI. Plan your perfect
              trip in minutes.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/destinations">
                <Button size="lg" className="gap-2 text-base">
                  Explore Destinations
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/assistant">
                <Button variant="outline" size="lg" className="gap-2 text-base">
                  <Sparkles className="h-4 w-4" />
                  AI Assistant
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-b py-8">
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4"
          >
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link key={link.href} href={link.href}>
                  <Button
                    variant="outline"
                    size="lg"
                    className="gap-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                  >
                    <Icon className="h-5 w-5" />
                    {link.label}
                  </Button>
                </Link>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="container px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-12"
          >
            Why Choose AI Trip Guide?
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-xl border bg-card p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">{feature.title}</h3>
                  <p className="text-muted-foreground mt-2">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-between items-end mb-12"
          >
            <div>
              <h2 className="text-3xl font-bold">Trending Destinations</h2>
              <p className="text-muted-foreground mt-1">
                Discover where the world is traveling
              </p>
            </div>
            <Link href="/inspiration">
              <Button variant="outline">View All</Button>
            </Link>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trending?.slice(0, 4).map((dest, i) => (
              <motion.div
                key={dest.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link href={`/destinations?q=${encodeURIComponent(dest.name)}`}>
                  <div className="group rounded-xl overflow-hidden border bg-card hover:shadow-xl transition-all duration-300">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={dest.image}
                        alt={dest.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 25vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h3 className="font-semibold text-lg">{dest.name}</h3>
                        <p className="text-sm opacity-90">
                          {formatPrice(dest.priceEstimate.min)} -{" "}
                          {formatPrice(dest.priceEstimate.max)}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-primary/10 border border-primary/20 p-12 text-center"
          >
            <h2 className="text-3xl font-bold">Ready to explore?</h2>
            <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
              Let our AI assistant help you plan the perfect trip. Ask anything
              about destinations, hotels, or travel tips.
            </p>
            <Link href="/assistant" className="inline-block mt-6">
              <Button size="lg" className="gap-2">
                <Sparkles className="h-5 w-5" />
                Chat with AI Assistant
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
