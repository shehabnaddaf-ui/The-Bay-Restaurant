import type { Locale } from "@/types";
import type { Dictionary } from "@/types";
import { siteConfig, navLinks } from "@/constants/site";
import { Container } from "@/components/ui/Container";
import { assetUrl } from "@/lib/assets";
import Image from "next/image";
import Link from "next/link";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer({ locale, dict }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ivory/5 bg-charcoal py-16">
      <Container>
        <div className="flex flex-col items-center gap-10 md:flex-row md:justify-between">
          <div className="text-center md:text-start">
            <Link href={`/${locale}`} className="relative mx-auto block h-14 w-32 md:mx-0">
              <Image
                src={assetUrl("/images/logo.png")}
                alt="The Bay Restaurant"
                fill
                className="object-contain"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm text-ivory-muted">
              {dict.footer.tagline}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-6">
              {navLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-xs uppercase tracking-widest text-ivory-muted transition-colors hover:text-gold"
                  >
                    {dict.nav[link.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="gold-line my-10" />

        <p className="text-center text-xs text-ivory-muted/60">
          © {year} {siteConfig.name}. {dict.footer.rights}
        </p>
      </Container>
    </footer>
  );
}
