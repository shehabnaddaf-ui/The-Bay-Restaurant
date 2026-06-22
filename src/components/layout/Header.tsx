"use client";

import type { Locale } from "@/types";
import type { Dictionary } from "@/types";
import { navLinks } from "@/constants/site";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Container } from "@/components/ui/Container";
import { assetUrl } from "@/lib/assets";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export function Header({ locale, dict }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-ivory/5 bg-charcoal/95 backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <Container>
        <nav
          className="flex h-20 items-center justify-between"
          aria-label="Main navigation"
        >
          <Link href={`/${locale}`} className="relative h-12 w-28 sm:w-32">
            <Image
              src={assetUrl("/images/logo.png")}
              alt="The Bay Restaurant"
              fill
              className="object-contain object-left rtl:object-right"
              priority
            />
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <li key={link.key}>
                <a
                  href={link.href}
                  className="text-xs font-medium uppercase tracking-[0.15em] text-ivory-muted transition-colors hover:text-gold"
                >
                  {dict.nav[link.key]}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <LanguageSwitcher locale={locale} />
            <button
              className="p-2 text-ivory lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>
      </Container>

      {mobileOpen && (
        <div className="border-t border-ivory/5 bg-charcoal/98 lg:hidden">
          <Container className="py-6">
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 text-sm uppercase tracking-widest text-ivory-muted transition-colors hover:text-gold"
                  >
                    {dict.nav[link.key]}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      )}
    </header>
  );
}
