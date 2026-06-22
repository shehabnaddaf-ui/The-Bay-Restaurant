import type { Dish } from "@/types";
import { dishes } from "./dishes";

/** Known dimensions for featured-slot image selection (width × height). */
const DISH_IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "/images/dishes/dish-01.webp": { width: 1024, height: 576 },
  "/images/dishes/dish-02.webp": { width: 1080, height: 1350 },
  "/images/dishes/dish-03.webp": { width: 1080, height: 1346 },
  "/images/dishes/dish-04.webp": { width: 1080, height: 1346 },
  "/images/dishes/dish-05.webp": { width: 1080, height: 1346 },
  "/images/dishes/dish-06.webp": { width: 1080, height: 1350 },
  "/images/dishes/dish-07.webp": { width: 1024, height: 1280 },
  "/images/dishes/dish-08.webp": { width: 1080, height: 1350 },
  "/images/dishes/dish-09.webp": { width: 1080, height: 1350 },
  "/images/dishes/dish-10.webp": { width: 1080, height: 1350 },
  "/images/dishes/dish-11.webp": { width: 1080, height: 1346 },
  "/images/dishes/dish-12.webp": { width: 1080, height: 1350 },
  "/images/dishes/dish-13.webp": { width: 1080, height: 1350 },
  "/images/dishes/dish-14.webp": { width: 1027, height: 1280 },
};

const FEATURED_MIN_WIDTH = 1200;
const FEATURED_MIN_ASPECT = 1.4; // landscape-friendly for 16/9–3/2 slots

function getImageMeta(path: string) {
  return DISH_IMAGE_DIMENSIONS[path] ?? { width: 0, height: 0 };
}

function landscapeScore(path: string): number {
  const { width, height } = getImageMeta(path);
  if (!width || !height) return 0;
  const aspect = width / height;
  if (aspect < FEATURED_MIN_ASPECT) return 0;
  return width * aspect;
}

/**
 * Returns the featured dish, using the best available landscape asset
 * when the assigned image is too small or portrait for the featured slot.
 */
export function resolveFeaturedDish(): Dish {
  const featured = dishes.find((d) => d.featured);
  if (!featured) throw new Error("No featured dish defined");

  const meta = getImageMeta(featured.image);
  const aspect = meta.width / meta.height;
  const fitsSlot =
    meta.width >= FEATURED_MIN_WIDTH && aspect >= FEATURED_MIN_ASPECT;

  if (fitsSlot) return featured;

  const bestLandscape = [...dishes]
    .filter((d) => d.image !== featured.image)
    .sort((a, b) => landscapeScore(b.image) - landscapeScore(a.image))
    .find((d) => landscapeScore(d.image) > 0);

  if (bestLandscape && landscapeScore(bestLandscape.image) > landscapeScore(featured.image)) {
    return { ...featured, image: bestLandscape.image };
  }

  return featured;
}

export const featuredDish = resolveFeaturedDish();

export const rowADishes = dishes.filter((d) => !d.featured).slice(0, 2);
export const rowBDishes = dishes.filter((d) => !d.featured).slice(2, 5);
export const remainingDishes = dishes.filter((d) => !d.featured).slice(5);
