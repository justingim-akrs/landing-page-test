"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { INSIGHTS, UI } from "@/lib/constants";
import { useLanguage } from "@/lib/language-context";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import type { Bilingual } from "@/types";

type Category = "all" | "newsletter" | "legal-trend" | "award";

const TABS: { id: Category; label: Bilingual }[] = [
  { id: "all", label: UI.insights.tabAll },
  { id: "newsletter", label: UI.insights.tabNewsletter },
  { id: "legal-trend", label: UI.insights.tabLegalTrend },
  { id: "award", label: UI.insights.tabAward },
];

export function InsightsSection() {
  const [activeTab, setActiveTab] = useState<Category>("all");
  const { t } = useLanguage();

  const filtered = activeTab === "all" ? INSIGHTS : INSIGHTS.filter((i) => i.category === activeTab);

  return (
    <section id="insights" className="section-padding bg-off-white">
      <div className="content-container">
        <SectionHeading title={t(UI.insights.sectionTitle)} subtitle={t(UI.insights.sectionSub)} />

        <div className="flex justify-center gap-2 mb-12">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 text-sm tracking-wide transition-all duration-300 ${
                activeTab === tab.id ? "bg-navy-deep text-white" : "bg-transparent text-medium-gray hover:text-charcoal border border-light-gray"
              }`}
            >
              {t(tab.label)}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab} variants={staggerContainer} initial="hidden" animate="visible" exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filtered.map((insight) => (
              <motion.article
                key={insight.id}
                variants={fadeInUp}
                className={`group bg-white p-8 hover:shadow-lg transition-shadow duration-500 cursor-pointer ${insight.featured && activeTab === "all" ? "lg:row-span-2 flex flex-col justify-between" : ""}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[11px] text-gold border border-gold/30 px-2.5 py-0.5 tracking-wide">{t(insight.categoryLabel)}</span>
                  <span className="text-xs text-medium-gray">{insight.date}</span>
                </div>
                <h3
                  className={`font-bold text-charcoal leading-snug mb-4 ${insight.featured && activeTab === "all" ? "text-xl lg:text-2xl" : "text-lg"}`}
                  style={{ fontFamily: "var(--font-noto-serif-kr)" }}
                >
                  {t(insight.title)}
                </h3>
                <div className="flex items-center gap-2 text-gold group-hover:text-gold-light transition-colors duration-300">
                  <span className="text-xs tracking-wide">{t(UI.insights.readMore)}</span>
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
