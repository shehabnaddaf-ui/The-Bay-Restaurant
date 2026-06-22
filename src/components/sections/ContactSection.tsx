import type { Locale } from "@/types";
import type { Dictionary } from "@/types";
import { branches } from "@/data/branches";
import { siteConfig } from "@/constants/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { Phone, MapPin } from "lucide-react";

interface ContactSectionProps {
  locale: Locale;
  dict: Dictionary;
}

export function ContactSection({ locale, dict }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="py-24 md:py-32"
      aria-labelledby="contact-heading"
    >
      <Container size="narrow">
        <MotionReveal>
          <SectionHeading
            label={dict.contact.label}
            title={dict.contact.title}
            align="center"
          />
        </MotionReveal>

        <MotionReveal delay={0.1}>
          <div className="mx-auto max-w-lg space-y-8 text-center">
            <div>
              <p className="mb-3 text-xs uppercase tracking-widest text-gold">
                {dict.contact.phone}
              </p>
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center gap-2 font-display text-2xl text-ivory transition-colors hover:text-gold"
              >
                <Phone className="h-5 w-5" aria-hidden />
                {siteConfig.phone}
              </a>
            </div>

            <div>
              <p className="mb-3 text-xs uppercase tracking-widest text-gold">
                {dict.contact.instagram}
              </p>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="ghost">
                  <InstagramIcon className="h-4 w-4" />
                  {siteConfig.instagramHandle}
                </Button>
              </a>
            </div>

            <div>
              <p className="mb-4 text-xs uppercase tracking-widest text-gold">
                {dict.contact.branches}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                {branches.map((branch) => (
                  <a
                    key={branch.id}
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${locale === "ar" ? branch.nameAr : branch.nameEn} — Google Maps`}
                  >
                    <Button variant="secondary" className="w-full sm:w-auto">
                      <MapPin className="h-4 w-4" aria-hidden />
                      {locale === "ar" ? branch.nameAr : branch.nameEn}
                    </Button>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
