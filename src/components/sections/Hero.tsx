"use client";

import type { Dictionary } from "@/types";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { assetUrl } from "@/lib/assets";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface HeroProps {
  dict: Dictionary;
}

export function Hero({ dict }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-dvh items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      <motion.div className="absolute inset-0" style={{ y }}>
        <Image
          src={assetUrl("/images/hero.webp")}
          alt={dict.hero.imageAlt}
          fill
          priority
          fetchPriority="high"
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/75 via-charcoal/60 to-charcoal" />

      <motion.div style={{ opacity }} className="relative z-10 w-full pt-20">
        <Container size="narrow" className="text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-gold/80">
            {dict.hero.line1}
          </p>
          <h1 className="font-display text-5xl font-light leading-[1.1] text-ivory sm:text-6xl md:text-7xl lg:text-8xl">
            {dict.hero.line2}
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-ivory-muted sm:text-lg">
            {dict.hero.description}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#menu">
              <Button variant="primary">{dict.hero.exploreMenu}</Button>
            </a>
            <a href="#order">
              <Button variant="secondary">{dict.hero.orderOnline}</Button>
            </a>
          </div>
        </Container>
      </motion.div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="h-10 w-px bg-gradient-to-b from-gold/60 to-transparent"
          aria-hidden
        />
      </div>
    </section>
  );
}
