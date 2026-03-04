"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { MENU_ITEMS, type MenuCategorySlug } from "@/lib/menu-data";

function formatCategoryLabel(category: MenuCategorySlug) {
  switch (category) {
    case "soslu-toyuqlar":
      return "Soslu Toyuqlar";
    case "makarnalar":
      return "Makarnalar";
    case "tantuni":
      return "Tantuni";
    case "tostlar":
      return "Tostlar";
    case "menemen":
      return "Menemen";
    case "ickiler":
      return "İçkilər";
    default:
      return "Hamısı";
  }
}

export function MenuGrid() {
  const searchParams = useSearchParams();
  const categoryParam = (searchParams.get("category") ??
    "hamisi") as MenuCategorySlug | "hamisi";

  const items =
    categoryParam === "hamisi"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === categoryParam);

  const currentLabel =
    categoryParam === "hamisi"
      ? "Hamısı"
      : formatCategoryLabel(categoryParam as MenuCategorySlug);

  return (
    <section id="menu" className="space-y-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
          {currentLabel}
        </h2>
        <p className="text-sm text-muted-foreground">
          Kateqoriyaya görə menyunu süzgəcdən keçir.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <Card
            key={item.id}
            className="group overflow-hidden border-border/70 bg-card/80 transition hover:-translate-y-1 hover:border-primary/60 hover:shadow-md animate-in fade-in-50 duration-500"
          >
            <div className="relative mx-4 mb-4 overflow-hidden rounded-lg bg-muted">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              {item.isPopular ? (
                <div className="pointer-events-none absolute left-3 top-3 inline-flex items-center rounded-full bg-primary/90 px-2.5 py-1 text-xs font-medium text-primary-foreground shadow-sm">
                  Çox sevilən
                </div>
              ) : null}
            </div>
            <CardHeader className="px-4 pt-0">
              <CardTitle className="flex items-start justify-between gap-2 text-base sm:text-lg">
                <span>{item.title}</span>
                <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold text-secondary-foreground sm:text-sm">
                  {item.price}
                </span>
              </CardTitle>
              <CardDescription className="line-clamp-3 text-xs sm:text-sm">
                {item.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="px-4 pb-3 pt-0">
              <p className="text-[11px] uppercase tracking-wide text-muted-foreground/80">
                {formatCategoryLabel(item.category)}
              </p>
            </CardContent>
            <CardFooter className="flex justify-end px-4 pt-0">
              <Button
                size="xs"
                variant="ghost"
                className={cn(
                  "h-7 text-xs text-primary hover:bg-primary/5 hover:text-primary"
                )}
              >
                Ətraflı məlumat sonradan əlavə olunacaq
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}

