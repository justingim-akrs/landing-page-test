"use client";

import { motion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AWARDS, AWARD_LOGOS, UI } from "@/lib/constants";
import { useLanguage } from "@/lib/language-context";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function AwardsSection() {
  const { t } = useLanguage();
  const doubled = [...AWARD_LOGOS, ...AWARD_LOGOS];

  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="content-container">
        <SectionHeading title={t(UI.awards.sectionTitle)} subtitle={t(UI.awards.sectionSub)} />
      </div>

      <div className="relative mb-16 py-8 border-y border-light-gray">
        <div className="animate-ticker flex items-center gap-16 whitespace-nowrap">
          {doubled.map((logo, i) => (
            <span key={i} className="text-medium-gray/40 text-lg font-medium tracking-wide shrink-0 hover:text-charcoal transition-colors duration-300" style={{ fontFamily: "var(--font-display)" }}>
              {logo}
            </span>
          ))}
        </div>
      </div>

      <div className="content-container">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {AWARDS.map((award) => (
            <motion.div key={award.id} variants={fadeInUp} className="relative p-8 border-r-2 border-gold bg-off-white">
              <p className="text-gold text-xs tracking-[0.15em] uppercase font-medium mb-2" style={{ fontFamily: "var(--font-display)" }}>
                {award.source} {award.year}
              </p>
              <p className="text-charcoal font-bold text-lg mb-3">{award.ranking} — {t(award.area)}</p>
              <p className="text-dark-gray text-sm italic leading-relaxed" style={{ fontFamily: "var(--font-noto-serif-kr)" }}>
                &ldquo;{t(award.quote)}&rdquo;
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
