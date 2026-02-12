"use client";

import { motion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { STATISTICS, UI } from "@/lib/constants";
import { useLanguage } from "@/lib/language-context";
import { fadeInLeft, fadeInRight, fadeInUp, staggerContainer } from "@/lib/animations";

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="section-padding bg-off-white">
      <div className="content-container">
        <SectionHeading title={t(UI.about.sectionTitle)} subtitle={t(UI.about.sectionSub)} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          <RevealOnScroll variants={fadeInLeft}>
            <div className="relative overflow-hidden aspect-[4/3]">
              <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80" alt={t(UI.about.imageAlt)} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-navy-deep/10" />
            </div>
          </RevealOnScroll>

          <RevealOnScroll variants={fadeInRight}>
            <h3 className="text-2xl lg:text-3xl font-bold text-charcoal leading-snug mb-6" style={{ fontFamily: "var(--font-noto-serif-kr)" }}>
              {t(UI.about.heading1)}<br />{t(UI.about.heading2)}
            </h3>
            <div className="space-y-4 text-dark-gray leading-relaxed">
              <p>{t(UI.about.p1)}</p>
              <p>{t(UI.about.p2)}</p>
            </div>
          </RevealOnScroll>
        </div>

        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATISTICS.map((stat) => (
            <motion.div key={stat.label.kr} variants={fadeInUp} className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-gold mb-2">
                <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <div className="text-sm text-medium-gray tracking-wide">{t(stat.label)}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
