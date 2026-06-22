import type { Locale } from "@/types";
import type { Dictionary } from "@/types";
import { branches } from "@/data/branches";
import { BranchCard } from "@/components/ui/BranchCard";
import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface BranchLocationsProps {
  locale: Locale;
  dict: Dictionary;
}

export function BranchLocations({ locale, dict }: BranchLocationsProps) {
  return (
    <section
      id="branches"
      className="bg-espresso/40 py-24 md:py-32"
      aria-labelledby="branches-heading"
    >
      <Container>
        <MotionReveal>
          <SectionHeading
            label={dict.branches.label}
            title={dict.branches.title}
            align="center"
          />
        </MotionReveal>

        <div className="grid gap-8 md:grid-cols-2">
          {branches.map((branch, i) => (
            <MotionReveal key={branch.id} delay={i * 0.1}>
              <BranchCard
                branch={branch}
                locale={locale}
                dict={dict.branches}
              />
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
