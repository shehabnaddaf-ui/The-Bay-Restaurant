export type Locale = "en" | "ar";

export type MenuCategory =
  | "starters"
  | "main"
  | "biryani"
  | "tandoori"
  | "bread"
  | "drinks"
  | "desserts";

export interface MenuItem {
  id: string;
  nameEn: string;
  nameAr: string;
  category: MenuCategory;
  descriptionEn?: string;
  descriptionAr?: string;
  isSignature?: boolean;
}

export interface Dish {
  id: string;
  image: string;
  nameEn: string;
  nameAr: string;
  categoryEn: string;
  categoryAr: string;
  descriptionEn: string;
  descriptionAr: string;
  featured?: boolean;
}

export interface Branch {
  id: string;
  nameEn: string;
  nameAr: string;
  phone: string;
  whatsapp: string;
  mapsUrl: string;
}

export interface OrderPlatform {
  id: string;
  name: string;
  url: string;
  color: string;
}

export interface WhyFeature {
  id: string;
  icon: "flame" | "leaf" | "sparkles" | "map-pin";
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
}

export interface Dictionary {
  nav: {
    story: string;
    dishes: string;
    menu: string;
    gallery: string;
    branches: string;
    order: string;
    contact: string;
  };
  hero: {
    line1: string;
    line2: string;
    description: string;
    exploreMenu: string;
    orderOnline: string;
    imageAlt: string;
  };
  brandStory: {
    label: string;
    title: string;
    paragraph1: string;
    paragraph2: string;
    imageAlt: string;
  };
  whyTheBay: {
    label: string;
    title: string;
  };
  signatureDishes: {
    label: string;
    title: string;
    featured: string;
  };
  menu: {
    label: string;
    title: string;
    signature: string;
    categories: Record<MenuCategory, string>;
  };
  gallery: {
    label: string;
    title: string;
    images: [string, string, string, string, string, string];
  };
  branches: {
    label: string;
    title: string;
    callBranch: string;
    whatsappBranch: string;
    openMaps: string;
  };
  order: {
    label: string;
    title: string;
    subtitle: string;
  };
  social: {
    label: string;
    title: string;
    follow: string;
    handle: string;
  };
  contact: {
    label: string;
    title: string;
    phone: string;
    instagram: string;
    branches: string;
  };
  footer: {
    tagline: string;
    rights: string;
  };
}
