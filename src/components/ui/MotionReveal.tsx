"use client";

import { fadeUpVariants } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { motion, type HTMLMotionProps } from "framer-motion";

interface MotionRevealProps extends HTMLMotionProps<"div"> {
  delay?: number;
}

export function MotionReveal({
  className,
  children,
  delay = 0,
  ...props
}: MotionRevealProps) {
  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: fadeUpVariants.hidden,
        visible: {
          ...fadeUpVariants.visible,
          transition: {
            ...(fadeUpVariants.visible.transition as object),
            delay,
          },
        },
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
