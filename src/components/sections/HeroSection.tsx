"use client";

import { motion } from "motion/react";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { ScrollIndicator } from "@/components/ui/ScrollIndicator";
import { UI } from "@/lib/constants";
import { useLanguage } from "@/lib/language-context";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-navy-deep">
      <motion.div
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/70 via-navy-deep/80 to-navy-deep/90" />
      </motion.div>

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-16 h-[1.5px] bg-gold mx-auto mb-10 origin-center"
        />

        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-2"
          style={{ fontFamily: "var(--font-noto-serif-kr)" }}
        >
          <AnimatedText text={t(UI.hero.line1)} delay={0.8} />
        </h1>
        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-8"
          style={{ fontFamily: "var(--font-noto-serif-kr)" }}
        >
          <AnimatedText text={t(UI.hero.line2)} delay={1.2} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-white/50 text-sm md:text-base tracking-[0.15em] mb-4"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          {t(UI.hero.subtitleAlt)}
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 2.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-16 h-[1.5px] bg-gold mx-auto mt-8 mb-12 origin-center"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#practice" className="px-8 py-3.5 bg-gold text-white text-sm font-medium tracking-[0.05em] hover:bg-gold-light transition-colors duration-300">
            {t(UI.hero.ctaPractice)}
          </a>
          <a href="#contact" className="px-8 py-3.5 border border-white/30 text-white text-sm font-medium tracking-[0.05em] hover:bg-white hover:text-navy-deep transition-all duration-300">
            {t(UI.hero.ctaContact)}
          </a>
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
