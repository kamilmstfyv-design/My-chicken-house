"use client";

import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, A11y } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { cn } from "@/lib/utils";

const SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1551183053-bf52a1dcc41a?w=800&q=80",
    title: "Ev usulu makarna",
    description:
      "Hər gün təzə hazırlanan xəmirdən, ənənəvi reseptlərlə. İtalyan keyfiyyəti, yerli dad.",
  },
  {
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800&q=80",
    title: "Klassik soslar",
    description:
      "Bolonyez, karbonara, pesto və özəl soslarımız. Hər birinin hekayəsi var.",
  },
  {
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800&q=80",
    title: "İstəkartı məkan",
    description:
      "Sakit və isti atmosfer. Dostlarla bir fincan şərab, bir boşqab makarna.",
  },
  {
    image: "https://images.unsplash.com/photo-1579684947550-22e945225d9a?w=800&q=80",
    title: "Xüsusi günlər",
    description:
      "Doğum günü, yubiley və xüsusi tədbirlər üçün rezervasiya və menü seçimləri.",
  },
];

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [swiperRef, setSwiperRef] = useState<SwiperType | null>(null);

  const active = SLIDES[activeIndex];

  return (
    <section className="w-full overflow-hidden border-b bg-muted/30 animate-in fade-in-50 duration-500">
      <div
        className={cn(
          "mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8",
          "md:flex-row md:items-stretch md:gap-8 md:min-h-[420px]"
        )}
      >
        {/* Açıqlamalar — böyük ekranda sol, kiçikdə aşağı (order ilə yuxarıda göstərmək olar) */}
        <div
          className={cn(
            "flex flex-1 flex-col justify-center order-2 md:order-1 md:min-w-0 md:max-w-[45%]"
          )}
        >
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl text-foreground">
              {active.title}
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {active.description}
            </p>
          </div>
          {/* Kiçik ekranda slide göstərici */}
          <div className="mt-4 flex gap-1.5 md:hidden">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => swiperRef?.slideTo(i)}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-colors",
                  i === activeIndex ? "bg-primary" : "bg-muted-foreground/30"
                )}
                aria-label={`Slayd ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Carousel — böyük ekranda sağ, kiçikdə yuxarı */}
        <div className="relative order-1 md:order-2 w-full flex-1 overflow-hidden rounded-lg bg-muted md:min-h-[380px]">
          <Swiper
            onSwiper={setSwiperRef}
            onSlideChange={(s) => setActiveIndex(s.realIndex)}
            modules={[Autoplay, A11y]}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            loop
            a11y={{ enabled: true }}
            className="h-full w-full"
          >
            {SLIDES.map((slide, i) => (
              <SwiperSlide key={i}>
                <div className="relative aspect-[16/10] w-full md:aspect-auto md:h-full">
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority={i === 0}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          {/* Böyük ekranda nöqtə göstərici */}
          <div className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 gap-1.5 md:flex">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => swiperRef?.slideTo(i)}
                className={cn(
                  "size-2 rounded-full transition-colors",
                  i === activeIndex ? "bg-primary" : "bg-white/60"
                )}
                aria-label={`Slayd ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
