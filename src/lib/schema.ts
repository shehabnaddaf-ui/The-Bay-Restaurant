import type { Locale } from "@/types";
import { siteConfig } from "@/constants/site";
import { branches } from "@/data/branches";

export function getRestaurantSchema(locale: Locale) {
  const isAr = locale === "ar";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Restaurant", "LocalBusiness"],
        "@id": `${siteConfig.url}/${locale}#restaurant`,
        name: isAr ? siteConfig.nameAr : siteConfig.name,
        description: siteConfig.descriptions[locale],
        url: `${siteConfig.url}/${locale}`,
        telephone: siteConfig.phone,
        servesCuisine: "Indian",
        priceRange: "$$",
        image: `${siteConfig.url}/images/hero.webp`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Jeddah",
          addressRegion: "Makkah",
          addressCountry: "SA",
        },
        inLanguage: locale,
        sameAs: [siteConfig.instagram],
        hasMenu: `${siteConfig.url}/${locale}#menu`,
      },
      ...branches.map((branch) => ({
        "@type": "Restaurant",
        "@id": `${siteConfig.url}/${locale}#${branch.id}`,
        name: isAr
          ? `${siteConfig.nameAr} — ${branch.nameAr}`
          : `${siteConfig.name} — ${branch.nameEn}`,
        telephone: `+966${branch.phone.replace(/^0/, "")}`,
        url: branch.mapsUrl,
        parentOrganization: {
          "@id": `${siteConfig.url}/${locale}#restaurant`,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Jeddah",
          addressCountry: "SA",
        },
      })),
    ],
  };
}
