"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#menu", label: "Menyu" },
  { href: "/carx", label: "Şans Çarxı" },
  { href: "#hakkimizda", label: "Haqqımızda" },
  { href: "#ne-ucun-biz", label: "Niyə biz?" },
  { href: "#elaqe", label: "Əlaqə" },
] as const;

function NavLinks({ className }: { className?: string }) {
  return (
    <nav className={cn("flex items-center gap-6", className)}>
      {NAV_LINKS.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className="text-sm font-medium text-foreground/90 transition-all hover:text-primary hover:-translate-y-0.5"
        >
          <span className="inline-flex items-center gap-1">
            <span>{label}</span>
            {label === "Şans Çarxı" && (
              <span className="rounded-full bg-orange-500/90 px-1.5 py-0.5 text-[10px] font-semibold text-white shadow-sm animate-pulse">
                Yeni
              </span>
            )}
          </span>
        </Link>
      ))}
    </nav>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2 justify-between w-full">
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight bg-gradient-to-r from-orange-500 via-amber-400 to-pink-500 bg-clip-text text-transparent"
          >
            Makarnacı
          </Link>
          <Link href="/carx" className="sm:hidden">
            <Button variant="outline">
              <span className="text-orange-500">Şans Çarxı</span>
            </Button>
          </Link>
        </div>

        {/* Desktop nav */}
        <NavLinks className="hidden md:flex" />

        {/* Mobile: hamburger + sheet */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Menünü aç"
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            showCloseButton={true}
            className="flex flex-col py-12"
          >
            <SheetTitle className="sr-only">Navigasiya</SheetTitle>
            <nav className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
              {NAV_LINKS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="text-lg font-medium text-foreground transition-colors hover:text-foreground/80"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
