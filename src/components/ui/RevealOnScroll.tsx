"use client";

import { motion, type Variants } from "motion/react";
import { fadeInUp } from "@/lib/animations";

interface RevealOnScrollProps {
  children: React.ReactNode;
  variants?: Variants;
  className?: string;
  delay?: number;
}

export function RevealOnScroll({
  children,
  variants = fadeInUp,
  className,
  delay = 0,
}: RevealOnScrollProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={variants}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
