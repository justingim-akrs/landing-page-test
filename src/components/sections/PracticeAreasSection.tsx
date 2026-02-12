"use client";

import { motion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PRACTICE_AREAS, UI } from "@/lib/constants";
import { useLanguage } from "@/lib/language-context";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const PRACTICE_ICONS: Record<string, string> = {
  corporate: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
  ma: "M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4",
  litigation: "M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3",
  ip: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
  realestate: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  tax: "M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z",
  finance: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  labor: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
};

export function PracticeAreasSection() {
  const { lang, t } = useLanguage();

  return (
    <section id="practice" className="section-padding bg-white">
      <div className="content-container">
        <SectionHeading title={t(UI.practice.sectionTitle)} subtitle={t(UI.practice.sectionSub)} />

        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PRACTICE_AREAS.map((area) => (
            <motion.div key={area.id} variants={fadeInUp} className="group relative p-8 border-l-2 border-light-gray bg-white hover:bg-navy-deep hover:border-gold transition-all duration-500 cursor-pointer">
              <svg className="w-8 h-8 mb-6 text-gold group-hover:text-white transition-colors duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d={PRACTICE_ICONS[area.id]} />
              </svg>
              <h3 className="text-lg font-bold text-charcoal group-hover:text-white mb-1 transition-colors duration-500" style={{ fontFamily: "var(--font-noto-serif-kr)" }}>
                {t(area.title)}
              </h3>
              <p className="text-xs text-medium-gray group-hover:text-white/50 tracking-wide mb-4 transition-colors duration-500">
                {lang === "kr" ? area.title.en : area.title.kr}
              </p>
              <p className="text-sm text-dark-gray group-hover:text-white/70 leading-relaxed transition-colors duration-500">
                {t(area.description)}
              </p>
              <div className="mt-6 text-gold group-hover:text-gold-light transition-all duration-300">
                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
