"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const MENU_CATEGORIES = [
  { slug: "hamisi", label: "Hamısı" },
  { slug: "soslu-toyuqlar", label: "Soslu Toyuqlar" },
  { slug: "makarnalar", label: "Makarnalar" },
  { slug: "tantuni", label: "Tantuni" },
  { slug: "tostlar", label: "Tostlar" },
  { slug: "menemen", label: "Menemen" },
  { slug: "ickiler", label: "İçkilər" },
] as const;

export type MenuCategorySlug = (typeof MENU_CATEGORIES)[number]["slug"];

export function MenuCategoryTabs() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentCategory =
    searchParams.get("category") ?? MENU_CATEGORIES[0].slug;

  const setCategory = useCallback(
    (slug: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("category", slug);
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  return (
    <section className="sticky top-14 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          {MENU_CATEGORIES.map(({ slug, label }) => {
            const isActive = currentCategory === slug;
            return (
              <Button
                key={slug}
                variant={isActive ? "default" : "outline"}
                size="sm"
                onClick={() => setCategory(slug)}
                className={cn(
                  "transition-transform transition-colors hover:-translate-y-0.5 active:scale-95",
                  isActive &&
                    "ring-2 ring-primary ring-offset-2 ring-offset-background",
                )}
              >
                {label}
              </Button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
