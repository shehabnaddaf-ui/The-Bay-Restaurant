"use client";

import type { Locale } from "@/types";
import type { Dictionary } from "@/types";
import { whyFeatures } from "@/data/why-the-bay";
import { Container } from "@/components/ui/Container";
import { FeatureBlock } from "@/components/ui/FeatureBlock";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer } from "@/lib/animations";
import { motion } from "framer-motion";

interface WhyTheBayProps {
  locale: Locale;
  dict: Dictionary;
}

export function WhyTheBay({ locale, dict }: WhyTheBayProps) {
  return (
    <section
      id="why"
      className="bg-espresso/40 py-24 md:py-32"
      aria-labelledby="why-heading"
    >
      <Container>
        <MotionReveal>
          <SectionHeading
            label={dict.whyTheBay.label}
            title={dict.whyTheBay.title}
            align="center"
          />
        </MotionReveal>

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {whyFeatures.map((feature, i) => (
            <motion.div
              key={feature.id}
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, delay: i * 0.1 },
                },
              }}
            >
              <FeatureBlock feature={feature} locale={locale} />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
