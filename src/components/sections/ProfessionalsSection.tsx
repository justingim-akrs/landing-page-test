"use client";

import { motion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROFESSIONALS, UI } from "@/lib/constants";
import { useLanguage } from "@/lib/language-context";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function ProfessionalsSection() {
  const { t } = useLanguage();

  return (
    <section id="professionals" className="section-padding bg-navy-deep">
      <div className="content-container">
        <SectionHeading title={t(UI.professionals.sectionTitle)} subtitle={t(UI.professionals.sectionSub)} light />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-center text-white/50 text-lg mb-16 max-w-xl mx-auto"
          style={{ fontFamily: "var(--font-noto-serif-kr)" }}
        >
          &ldquo;{t(UI.professionals.quote)}&rdquo;
        </motion.p>

        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROFESSIONALS.map((person) => (
            <motion.div key={person.id} variants={fadeInUp} className="group">
              <div className="relative overflow-hidden aspect-[3/4] mb-6">
                <img src={person.image} alt={t(person.name)} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-navy-deep/20 group-hover:bg-transparent transition-all duration-700" />
              </div>
              <h3 className="text-white text-xl font-bold mb-1" style={{ fontFamily: "var(--font-noto-serif-kr)" }}>{t(person.name)}</h3>
              <p className="text-white/50 text-sm mb-3">{t(person.position)}</p>
              <div className="w-8 h-[1.5px] bg-gold mb-3" />
              <p className="text-gold text-xs tracking-wide">{t(person.specialty)}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 }} className="text-center mt-16">
          <a href="#" className="inline-flex items-center gap-2 text-gold text-sm tracking-wide hover:text-gold-light transition-colors duration-300">
            {t(UI.professionals.viewAll)}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
