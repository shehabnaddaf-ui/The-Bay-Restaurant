import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label: string;
  title: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  label,
  title,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "text-center",
        className
      )}
    >
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-gold">
        {label}
      </p>
      <h2 className="font-display text-3xl font-light leading-tight text-ivory sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <div
        className={cn(
          "gold-line mt-6 w-16",
          align === "center" && "mx-auto"
        )}
      />
    </div>
  );
}
