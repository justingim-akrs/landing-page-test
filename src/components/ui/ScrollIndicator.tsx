"use client";

import { motion } from "motion/react";
import { UI } from "@/lib/constants";
import { useLanguage } from "@/lib/language-context";

export function ScrollIndicator() {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 3, duration: 0.8 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
    >
      <span className="text-[10px] text-white/40 tracking-[0.2em] uppercase">
        {t(UI.hero.scroll)}
      </span>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        className="w-[1px] h-8 bg-gradient-to-b from-gold to-transparent"
      />
    </motion.div>
  );
}
