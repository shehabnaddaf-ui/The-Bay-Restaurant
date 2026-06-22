import type { Locale } from "@/types";

export const locales: Locale[] = ["en", "ar"];
export const defaultLocale: Locale = "en";

export const siteConfig = {
  name: "The Bay Restaurant",
  nameAr: "مطعم ذا باي",
  tagline: "Bold Flavors. Modern Soul.",
  taglineAr: "نكهات جريئة. روح عصرية.",
  url: "https://thebayrestaurant.sa",
  /** Bump when public/images files change (same filename, new content). */
  assetVersion: "20260622-4",
  phone: "+966567376168",
  instagram: "https://www.instagram.com/thebayrestaurant_jed/",
  instagramHandle: "@thebayrestaurant_jed",
  address: {
    en: "Jeddah, Saudi Arabia",
    ar: "جدة، المملكة العربية السعودية",
  },
  keywords: {
    en: [
      "Indian Restaurant Jeddah",
      "Best Indian Food Jeddah",
      "Best Biryani Jeddah",
      "Fine Dining Jeddah",
      "The Bay Restaurant Jeddah",
    ],
    ar: [
      "مطعم هندي جدة",
      "أفضل برياني جدة",
      "مطعم هندي التحلية",
      "مطعم هندي البوادي",
      "مطعم هندي فاخر جدة",
    ],
  },
  descriptions: {
    en: "A refined Indian dining destination in Jeddah. The Bay Restaurant serves authentic recipes with contemporary elegance across Bawadi and Tahlia.",
    ar: "وجهة هندية راقية في جدة. يقدم مطعم ذا باي وصفات أصيلة بأناقة معاصرة في فرعي البوادي والتحلية.",
  },
} as const;

export const navLinks = [
  { href: "#story", key: "story" as const },
  { href: "#dishes", key: "dishes" as const },
  { href: "#menu", key: "menu" as const },
  { href: "#gallery", key: "gallery" as const },
  { href: "#branches", key: "branches" as const },
  { href: "#order", key: "order" as const },
  { href: "#contact", key: "contact" as const },
];
