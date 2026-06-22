"use client";

import type { OrderPlatform } from "@/types";
import { cn } from "@/lib/utils";

interface PartnerLogoProps {
  platform: OrderPlatform;
}

export function PartnerLogo({ platform }: PartnerLogoProps) {
  return (
    <a
      href={platform.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Order on ${platform.name}`}
      className="group flex flex-col items-center gap-3 px-6 py-4 transition-all duration-300"
    >
      <div
        className={cn(
          "flex h-14 w-14 items-center justify-center rounded-full border border-ivory/10 bg-espresso/80 text-lg font-bold transition-all duration-300 group-hover:border-gold/50 group-hover:shadow-[0_0_20px_rgba(194,155,64,0.15)]"
        )}
        style={{ color: platform.color }}
      >
        {platform.name.charAt(0)}
      </div>
      <span className="text-sm tracking-wide text-ivory-muted transition-colors group-hover:text-gold">
        {platform.name}
      </span>
      <span className="h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
    </a>
  );
}
