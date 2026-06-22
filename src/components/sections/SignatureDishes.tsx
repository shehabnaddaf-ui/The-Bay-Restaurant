"use client";

import type { Locale } from "@/types";
import type { Dictionary } from "@/types";
import type { Dish } from "@/types";
import {
  featuredDish,
  rowADishes,
  rowBDishes,
  remainingDishes,
} from "@/data/featured-dish";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { assetUrl } from "@/lib/assets";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface SignatureDishesProps {
  locale: Locale;
  dict: Dictionary;
}

function DishCard({
  dish,
  locale,
  size = "default",
  featuredLabel,
}: {
  dish: Dish;
  locale: Locale;
  size?: "featured" | "medium" | "small" | "default";
  featuredLabel?: string;
}) {
  const name = locale === "ar" ? dish.nameAr : dish.nameEn;
  const category = locale === "ar" ? dish.categoryAr : dish.categoryEn;
  const description = locale === "ar" ? dish.descriptionAr : dish.descriptionEn;
  const isFeatured = size === "featured";

  return (
    <article
      className={cn(
        "group relative overflow-hidden",
        isFeatured && "col-span-full",
        size === "medium" && "aspect-[4/3]",
        size === "small" && "aspect-square",
        size === "default" && "aspect-[3/4]"
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden",
          isFeatured
            ? "aspect-[16/9] md:aspect-[3/2]"
            : "h-full w-full"
        )}
      >
        <Image
          src={assetUrl(dish.image)}
          alt={name}
          fill
          className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
          sizes={
            isFeatured
              ? "(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1200px"
              : size === "medium"
                ? "(max-width: 768px) 100vw, 50vw"
                : "(max-width: 768px) 50vw, 33vw"
          }
          quality={isFeatured ? 90 : 82}
          priority={isFeatured}
          loading={isFeatured ? undefined : "lazy"}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent opacity-80 transition-opacity group-hover:opacity-90" />
        <div className="absolute inset-0 border border-transparent transition-colors duration-500 group-hover:border-gold/40" />

        <div
          className={cn(
            "absolute inset-x-0 bottom-0 p-5 sm:p-6",
            isFeatured && "p-8 sm:p-10"
          )}
        >
          {dish.featured && featuredLabel && (
            <span className="mb-2 inline-block text-xs uppercase tracking-[0.2em] text-gold">
              {featuredLabel}
            </span>
          )}
          <p className="text-xs uppercase tracking-widest text-ivory-muted">
            {category}
          </p>
          <h3
            className={cn(
              "font-display font-light text-ivory",
              isFeatured
                ? "mt-2 text-3xl sm:text-4xl md:text-5xl"
                : "mt-1 text-xl sm:text-2xl"
            )}
          >
            {name}
          </h3>
          {isFeatured && (
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ivory-muted">
              {description}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

export function SignatureDishes({ locale, dict }: SignatureDishesProps) {
  return (
    <section
      id="dishes"
      className="py-24 md:py-32 lg:py-40"
      aria-labelledby="dishes-heading"
    >
      <Container size="wide">
        <MotionReveal>
          <SectionHeading
            label={dict.signatureDishes.label}
            title={dict.signatureDishes.title}
          />
        </MotionReveal>

        <div className="space-y-4 md:space-y-6">
          <MotionReveal delay={0.1}>
            <DishCard
              dish={featuredDish}
              locale={locale}
              size="featured"
              featuredLabel={dict.signatureDishes.featured}
            />
          </MotionReveal>

          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            {rowADishes.map((dish, i) => (
              <MotionReveal key={dish.id} delay={0.15 + i * 0.05}>
                <DishCard dish={dish} locale={locale} size="medium" />
              </MotionReveal>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {rowBDishes.map((dish, i) => (
              <MotionReveal key={dish.id} delay={0.2 + i * 0.05}>
                <DishCard dish={dish} locale={locale} size="small" />
              </MotionReveal>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 md:gap-6">
            {remainingDishes.map((dish, i) => (
              <MotionReveal key={dish.id} delay={0.25 + i * 0.05}>
                <DishCard dish={dish} locale={locale} size="default" />
              </MotionReveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
