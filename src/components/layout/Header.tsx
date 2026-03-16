"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Plane, MapPin, Hotel, Car, Sparkles, Calendar, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useThemeStore } from "@/store/theme-store";
import { useUserStore } from "@/store/user-store";
import { cn } from "@/lib/utils";
import { useEffect } from "react";

const navLinks = [
  { href: "/destinations", label: "Destinations", icon: MapPin },
  { href: "/flights", label: "Flights", icon: Plane },
  { href: "/hotels", label: "Hotels", icon: Hotel },
  { href: "/cars", label: "Cars", icon: Car },
  { href: "/assistant", label: "AI Assistant", icon: Sparkles },
  { href: "/planner", label: "Trip Planner", icon: Calendar },
  { href: "/inspiration", label: "Inspiration", icon: Sun },
  { href: "/map", label: "Map", icon: MapPin },
];

export function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useThemeStore();
  const { isLoggedIn, loginDemo, logout } = useUserStore();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <Plane className="h-6 w-6 text-primary" />
          <span>AI Trip Guide</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.slice(0, 6).map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link key={link.href} href={link.href}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  size="sm"
                  className={cn("gap-1.5", isActive && "bg-primary/10")}
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Button>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>
          {isLoggedIn ? (
            <>
              <Link href="/dashboard">
                <Button variant="ghost" size="sm">
                  Dashboard
                </Button>
              </Link>
              <Button variant="outline" size="sm" onClick={logout}>
                Logout
              </Button>
            </>
          ) : (
            <Button size="sm" onClick={loginDemo}>
              Demo Login
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
