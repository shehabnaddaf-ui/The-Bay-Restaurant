"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface FilterTabsProps<T extends string> {
  tabs: { id: T; label: string }[];
  active: T;
  onChange: (id: T) => void;
  className?: string;
}

export function FilterTabs<T extends string>({
  tabs,
  active,
  onChange,
  className,
}: FilterTabsProps<T>) {
  return (
    <div
      className={cn(
        "flex flex-wrap gap-2 border-b border-ivory/10 pb-4",
        className
      )}
      role="tablist"
      aria-label="Filter categories"
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={active === tab.id}
          onClick={() => onChange(tab.id)}
          className={cn(
            "relative px-4 py-2 text-sm tracking-wide transition-colors",
            active === tab.id
              ? "text-gold"
              : "text-ivory-muted hover:text-ivory"
          )}
        >
          {active === tab.id && (
            <motion.span
              layoutId="activeTab"
              className="absolute inset-x-0 -bottom-4 h-px bg-gold"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
          {tab.label}
        </button>
      ))}
    </div>
  );
}
