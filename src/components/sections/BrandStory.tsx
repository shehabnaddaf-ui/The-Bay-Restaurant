import type { Dictionary } from "@/types";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { assetUrl } from "@/lib/assets";
import Image from "next/image";

interface BrandStoryProps {
  dict: Dictionary;
}

export function BrandStory({ dict }: BrandStoryProps) {
  return (
    <section id="story" className="py-24 md:py-32 lg:py-40" aria-labelledby="story-heading">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <MotionReveal>
            <SectionHeading
              label={dict.brandStory.label}
              title={dict.brandStory.title}
            />
            <p className="mb-6 text-base leading-relaxed text-ivory-muted">
              {dict.brandStory.paragraph1}
            </p>
            <p className="text-base leading-relaxed text-ivory-muted">
              {dict.brandStory.paragraph2}
            </p>
          </MotionReveal>

          <MotionReveal delay={0.15} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={assetUrl("/images/restaurant/restaurant-01.webp")}
                alt={dict.brandStory.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-gold/20" />
            </div>
            <div className="absolute -bottom-4 -start-4 -z-10 h-full w-full border border-gold/20" aria-hidden />
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
