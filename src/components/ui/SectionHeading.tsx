"use client";

import { motion } from "motion/react";
import { fadeInUp, drawLine } from "@/lib/animations";

interface SectionHeadingProps {
  title: string;
  subtitle: string;
  light?: boolean;
}

export function SectionHeading({
  title,
  subtitle,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className="text-center mb-16 lg:mb-20">
      <motion.h2
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-3 ${light ? "text-white" : "text-charcoal"}`}
        style={{ fontFamily: "var(--font-noto-serif-kr)" }}
      >
        {title}
      </motion.h2>
      <motion.p
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={`text-xs tracking-[0.2em] uppercase mb-6 ${light ? "text-white/50" : "text-medium-gray"}`}
      >
        {subtitle}
      </motion.p>
      <motion.div
        variants={drawLine}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="w-16 h-[2px] bg-gold mx-auto origin-center"
      />
    </div>
  );
}
