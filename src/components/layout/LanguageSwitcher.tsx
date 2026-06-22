"use client";

import type { Locale } from "@/types";
import { usePathname } from "next/navigation";
import Link from "next/link";

interface LanguageSwitcherProps {
  locale: Locale;
}

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const otherLocale = locale === "en" ? "ar" : "en";
  const targetPath = pathname.replace(`/${locale}`, `/${otherLocale}`);

  return (
    <Link
      href={targetPath}
      className="border border-ivory/15 px-3 py-1.5 text-xs font-medium uppercase tracking-widest text-ivory-muted transition-colors hover:border-gold/40 hover:text-gold"
      aria-label={locale === "en" ? "Switch to Arabic" : "Switch to English"}
    >
      {locale === "en" ? "عربي" : "EN"}
    </Link>
  );
}
