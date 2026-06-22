import type { Locale } from "@/types";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { Hero } from "@/components/sections/Hero";
import { BrandStory } from "@/components/sections/BrandStory";
import { WhyTheBay } from "@/components/sections/WhyTheBay";
import { BranchLocations } from "@/components/sections/BranchLocations";
import { OrderOnline } from "@/components/sections/OrderOnline";
import { SocialPresence } from "@/components/sections/SocialPresence";
import { ContactSection } from "@/components/sections/ContactSection";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";

const SignatureDishes = dynamic(
  () =>
    import("@/components/sections/SignatureDishes").then((m) => m.SignatureDishes),
  { ssr: true }
);

const MenuExperience = dynamic(
  () =>
    import("@/components/sections/MenuExperience").then((m) => m.MenuExperience),
  { ssr: true }
);

const RestaurantGallery = dynamic(
  () =>
    import("@/components/sections/RestaurantGallery").then(
      (m) => m.RestaurantGallery
    )
);

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isValidLocale(localeParam)) notFound();

  const locale = localeParam as Locale;
  const dict = await getDictionary(locale);

  return (
    <>
      <Hero dict={dict} />
      <BrandStory dict={dict} />
      <WhyTheBay locale={locale} dict={dict} />
      <SignatureDishes locale={locale} dict={dict} />
      <MenuExperience locale={locale} dict={dict} />
      <RestaurantGallery dict={dict} />
      <BranchLocations locale={locale} dict={dict} />
      <OrderOnline dict={dict} />
      <SocialPresence dict={dict} />
      <ContactSection locale={locale} dict={dict} />
    </>
  );
}
