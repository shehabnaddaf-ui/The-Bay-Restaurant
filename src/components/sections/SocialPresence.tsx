import type { Dictionary } from "@/types";
import { siteConfig } from "@/constants/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

interface SocialPresenceProps {
  dict: Dictionary;
}

export function SocialPresence({ dict }: SocialPresenceProps) {
  return (
    <section
      className="bg-espresso/30 py-24 md:py-32"
      aria-labelledby="social-heading"
    >
      <Container size="narrow" className="text-center">
        <MotionReveal>
          <SectionHeading
            label={dict.social.label}
            title={dict.social.title}
            align="center"
          />
        </MotionReveal>

        <MotionReveal delay={0.1}>
          <div className="mx-auto flex max-w-sm flex-col items-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center border border-gold/30 text-gold">
              <InstagramIcon className="h-7 w-7" />
            </div>
            <p className="mb-8 font-display text-2xl text-ivory">
              {dict.social.handle}
            </p>
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.social.follow}
            >
              <Button variant="primary">
                <InstagramIcon className="h-4 w-4" />
                {dict.social.follow}
              </Button>
            </a>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
