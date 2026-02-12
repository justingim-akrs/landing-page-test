"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { fadeInLeft, fadeInRight } from "@/lib/animations";
import { PRACTICE_AREAS, FIRM_NAME, UI } from "@/lib/constants";
import { useLanguage } from "@/lib/language-context";

export function ContactSection() {
  const { lang, t } = useLanguage();
  const address = UI.contact.address[lang];

  return (
    <section id="contact" className="section-padding bg-navy-deep">
      <div className="content-container">
        <SectionHeading title={t(UI.contact.sectionTitle)} subtitle={t(UI.contact.sectionSub)} light />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <RevealOnScroll variants={fadeInLeft}>
            <div className="text-white">
              <h3 className="text-2xl font-bold mb-8" style={{ fontFamily: "var(--font-noto-serif-kr)" }}>
                {t(FIRM_NAME)}
              </h3>
              <div className="space-y-6 text-white/60">
                <div>
                  <p className="text-xs text-gold tracking-[0.1em] uppercase mb-2">{t(UI.contact.addressLabel)}</p>
                  {address.map((line, i) => <p key={i}>{line}</p>)}
                </div>
                <div>
                  <p className="text-xs text-gold tracking-[0.1em] uppercase mb-2">{t(UI.contact.contactLabel)}</p>
                  <p>T. 02-1234-5678</p>
                  <p>F. 02-1234-5679</p>
                  <p>contact@jungkim.law</p>
                </div>
                <div className="w-12 h-[1px] bg-white/20" />
                <div>
                  <p className="text-xs text-gold tracking-[0.1em] uppercase mb-2">{t(UI.contact.officeHoursLabel)}</p>
                  <p>{t(UI.contact.hours)}</p>
                  <p className="text-white/30 text-sm mt-1">{t(UI.contact.hoursNote)}</p>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll variants={fadeInRight}>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs text-white/40 tracking-wide mb-2">{t(UI.contact.formName)}</label>
                <input type="text" className="w-full bg-transparent text-white border-b border-white/20 pb-3 focus:border-gold outline-none transition-colors duration-300 placeholder:text-white/20" placeholder={t(UI.contact.formNamePlaceholder)} />
              </div>
              <div>
                <label className="block text-xs text-white/40 tracking-wide mb-2">{t(UI.contact.formEmail)}</label>
                <input type="email" className="w-full bg-transparent text-white border-b border-white/20 pb-3 focus:border-gold outline-none transition-colors duration-300 placeholder:text-white/20" placeholder={t(UI.contact.formEmailPlaceholder)} />
              </div>
              <div>
                <label className="block text-xs text-white/40 tracking-wide mb-2">{t(UI.contact.formPhone)}</label>
                <input type="tel" className="w-full bg-transparent text-white border-b border-white/20 pb-3 focus:border-gold outline-none transition-colors duration-300 placeholder:text-white/20" placeholder={t(UI.contact.formPhonePlaceholder)} />
              </div>
              <div>
                <label className="block text-xs text-white/40 tracking-wide mb-2">{t(UI.contact.formArea)}</label>
                <select className="w-full bg-transparent text-white/60 border-b border-white/20 pb-3 focus:border-gold outline-none transition-colors duration-300 appearance-none cursor-pointer">
                  <option value="" className="bg-navy-deep">{t(UI.contact.formAreaPlaceholder)}</option>
                  {PRACTICE_AREAS.map((area) => (
                    <option key={area.id} value={area.id} className="bg-navy-deep">{t(area.title)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-white/40 tracking-wide mb-2">{t(UI.contact.formMessage)}</label>
                <textarea rows={4} className="w-full bg-transparent text-white border-b border-white/20 pb-3 focus:border-gold outline-none transition-colors duration-300 resize-none placeholder:text-white/20" placeholder={t(UI.contact.formMessagePlaceholder)} />
              </div>
              <button type="submit" className="w-full py-4 bg-gold text-white text-sm font-medium tracking-[0.05em] hover:bg-gold-light transition-colors duration-300 mt-4">
                {t(UI.contact.formSubmit)}
              </button>
            </form>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
