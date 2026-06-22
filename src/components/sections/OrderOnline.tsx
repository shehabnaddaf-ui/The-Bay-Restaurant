import type { Dictionary } from "@/types";
import { orderPlatforms } from "@/data/order-platforms";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { PartnerLogo } from "@/components/ui/PartnerLogo";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface OrderOnlineProps {
  dict: Dictionary;
}

export function OrderOnline({ dict }: OrderOnlineProps) {
  return (
    <section
      id="order"
      className="py-24 md:py-32"
      aria-labelledby="order-heading"
    >
      <Container size="narrow">
        <MotionReveal>
          <SectionHeading
            label={dict.order.label}
            title={dict.order.title}
            align="center"
          />
          <p className="-mt-8 mb-12 text-center text-sm text-ivory-muted">
            {dict.order.subtitle}
          </p>
        </MotionReveal>

        <MotionReveal delay={0.1}>
          <div className="flex flex-wrap items-center justify-center gap-2 border-y border-ivory/10 py-8 sm:gap-4">
            {orderPlatforms.map((platform) => (
              <PartnerLogo key={platform.id} platform={platform} />
            ))}
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
