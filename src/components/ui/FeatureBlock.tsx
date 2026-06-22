import type { WhyFeature } from "@/types";
import type { Locale } from "@/types";
import { Flame, Leaf, Sparkles, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap = {
  flame: Flame,
  leaf: Leaf,
  sparkles: Sparkles,
  "map-pin": MapPin,
};

interface FeatureBlockProps {
  feature: WhyFeature;
  locale: Locale;
  className?: string;
}

export function FeatureBlock({ feature, locale, className }: FeatureBlockProps) {
  const Icon = iconMap[feature.icon];
  const title = locale === "ar" ? feature.titleAr : feature.titleEn;
  const description =
    locale === "ar" ? feature.descriptionAr : feature.descriptionEn;

  return (
    <div
      className={cn(
        "group border border-ivory/8 bg-charcoal/50 p-8 transition-all duration-500 hover:border-gold/25",
        className
      )}
    >
      <div className="mb-6 flex h-12 w-12 items-center justify-center border border-gold/30 text-gold transition-colors group-hover:border-gold group-hover:bg-gold/10">
        <Icon className="h-5 w-5" aria-hidden />
      </div>
      <h3 className="font-display text-xl font-light text-ivory">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-ivory-muted">
        {description}
      </p>
    </div>
  );
}
