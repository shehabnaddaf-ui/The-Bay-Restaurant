import type { Locale } from "@/types";
import type { Dictionary } from "@/types";
import { en } from "./dictionaries/en";
import { ar } from "./dictionaries/ar";

const dictionaries: Record<Locale, Dictionary> = { en, ar };

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale];
}
