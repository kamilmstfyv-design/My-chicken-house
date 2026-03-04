import { Suspense } from "react";
import { HeroCarousel } from "@/components/hero-carousel";
import { Header } from "@/components/header";
import { MenuCategoryTabs } from "@/components/menu-category-tabs";
import { MenuGrid } from "@/components/menu-grid";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <HeroCarousel />
      <Suspense fallback={<div className="h-14" />}>
        <MenuCategoryTabs />
      </Suspense>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <Suspense fallback={null}>
          <MenuGrid />
        </Suspense>
      </main>
      <footer className="w-full border-t py-4">
        <div className="mx-auto max-w-6xl px-4 text-center text-sm text-muted-foreground sm:px-6">
          © Makarnacı
        </div>
      </footer>
    </div>
  );
}
