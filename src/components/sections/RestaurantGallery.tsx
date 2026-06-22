"use client";

import type { Dictionary } from "@/types";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { assetUrl } from "@/lib/assets";
import Image from "next/image";
import { cn } from "@/lib/utils";

const gallerySources = [
  { src: "/images/restaurant/restaurant-01.webp", layout: "featured" as const },
  { src: "/images/restaurant/restaurant-02.webp", layout: "medium" as const },
  { src: "/images/restaurant/restaurant-03.webp", layout: "medium" as const },
  { src: "/images/restaurant/restaurant-04.webp", layout: "support" as const },
  { src: "/images/restaurant/restaurant-05.webp", layout: "support" as const },
  { src: "/images/restaurant/restaurant-06.webp", layout: "support" as const },
];

interface RestaurantGalleryProps {
  dict: Dictionary;
}

export function RestaurantGallery({ dict }: RestaurantGalleryProps) {
  const galleryImages = gallerySources.map((img, index) => ({
    ...img,
    src: assetUrl(img.src),
    alt: dict.gallery.images[index],
  }));

  const featured = galleryImages.find((i) => i.layout === "featured")!;
  const medium = galleryImages.filter((i) => i.layout === "medium");
  const support = galleryImages.filter((i) => i.layout === "support");

  return (
    <section
      id="gallery"
      className="py-24 md:py-32 lg:py-40"
      aria-labelledby="gallery-heading"
    >
      <Container size="wide">
        <MotionReveal>
          <SectionHeading
            label={dict.gallery.label}
            title={dict.gallery.title}
            align="center"
          />
        </MotionReveal>

        <div className="grid gap-3 md:grid-cols-12 md:grid-rows-2 md:gap-4">
          <MotionReveal className="group relative overflow-hidden md:col-span-7 md:row-span-2">
            <div className="relative aspect-[4/3] md:aspect-auto md:h-full md:min-h-[480px]">
              <Image
                src={featured.src}
                alt={featured.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                sizes="(max-width: 768px) 100vw, 58vw"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-burgundy/0 transition-colors duration-500 group-hover:bg-burgundy/20" />
            </div>
          </MotionReveal>

          {medium.map((img, i) => (
            <MotionReveal
              key={img.src}
              delay={0.1 + i * 0.05}
              className={cn(
                "group relative overflow-hidden",
                "md:col-span-5",
                i === 0 ? "md:row-start-1" : "md:row-start-2"
              )}
            >
              <div className="relative aspect-[16/10] md:aspect-auto md:h-full md:min-h-[230px]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 42vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-burgundy/0 transition-colors duration-500 group-hover:bg-burgundy/20" />
              </div>
            </MotionReveal>
          ))}

          {support.map((img, i) => (
            <MotionReveal
              key={img.src}
              delay={0.2 + i * 0.05}
              className="group relative overflow-hidden md:col-span-4"
            >
              <div className="relative aspect-[4/3] md:aspect-[3/2]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 50vw, 33vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-burgundy/0 transition-colors duration-500 group-hover:bg-burgundy/20" />
              </div>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
