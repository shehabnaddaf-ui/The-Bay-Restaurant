"use client";

import type { Locale } from "@/types";
import type { Dictionary } from "@/types";
import type { MenuCategory } from "@/types";
import { menuItems, menuCategories } from "@/data/menu";
import { Container } from "@/components/ui/Container";
import { FilterTabs } from "@/components/ui/FilterTabs";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface MenuExperienceProps {
  locale: Locale;
  dict: Dictionary;
}

export function MenuExperience({ locale, dict }: MenuExperienceProps) {
  const [active, setActive] = useState<MenuCategory>("starters");

  const tabs = menuCategories.map((cat) => ({
    id: cat,
    label: dict.menu.categories[cat],
  }));

  const filtered = menuItems.filter((item) => item.category === active);

  return (
    <section
      id="menu"
      className="bg-espresso/30 py-24 md:py-32"
      aria-labelledby="menu-heading"
    >
      <Container>
        <MotionReveal>
          <SectionHeading
            label={dict.menu.label}
            title={dict.menu.title}
            align="center"
          />
        </MotionReveal>

        <MotionReveal delay={0.1}>
          <FilterTabs
            tabs={tabs}
            active={active}
            onChange={setActive}
            className="mb-12 justify-center"
          />
        </MotionReveal>

        <ul className="mx-auto max-w-3xl space-y-0" role="list">
          {filtered.map((item, i) => {
            const name = locale === "ar" ? item.nameAr : item.nameEn;
            const description =
              locale === "ar" ? item.descriptionAr : item.descriptionEn;

            return (
              <MotionReveal key={item.id} delay={i * 0.03}>
                <li
                  className={cn(
                    "group border-b border-ivory/8 py-6 transition-colors hover:border-gold/20",
                    i === 0 && "border-t"
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="font-display text-xl font-light text-ivory">
                          {name}
                        </h3>
                        {item.isSignature && (
                          <span className="text-[10px] uppercase tracking-[0.2em] text-gold">
                            {dict.menu.signature}
                          </span>
                        )}
                      </div>
                      {description && (
                        <p className="mt-1.5 text-sm text-ivory-muted">
                          {description}
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              </MotionReveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
