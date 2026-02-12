"use client";

import { FIRM_NAME, FIRM_TAGLINE, FIRM_LOGO_TEXT, PRACTICE_AREAS, NAV_ITEMS, UI } from "@/lib/constants";
import { useLanguage } from "@/lib/language-context";

export function Footer() {
  const { lang, t } = useLanguage();
  const address = UI.contact.address[lang];

  return (
    <footer className="bg-footer-bg text-white/60">
      <div className="content-container py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Logo & Tagline */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <span
                className="text-white text-2xl font-bold block"
                style={{ fontFamily: "var(--font-noto-serif-kr)" }}
              >
                {t(FIRM_LOGO_TEXT)}
              </span>
              <span
                className="text-gold text-xs tracking-[0.2em] uppercase"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Jung & Kim Law
              </span>
            </div>
            <div className="w-12 h-[1.5px] bg-gold mb-4" />
            <p
              className="text-white/40 text-sm italic leading-relaxed"
              style={{ fontFamily: "var(--font-noto-serif-kr)" }}
            >
              {t(FIRM_TAGLINE)}
            </p>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="text-white text-sm font-medium tracking-[0.08em] uppercase mb-6">
              {t(UI.footer.practiceAreas)}
            </h4>
            <ul className="space-y-3">
              {PRACTICE_AREAS.slice(0, 6).map((area) => (
                <li key={area.id}>
                  <a
                    href="#practice"
                    className="text-sm hover:text-gold transition-colors duration-300"
                  >
                    {t(area.title)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white text-sm font-medium tracking-[0.08em] uppercase mb-6">
              {t(UI.footer.quickLinks)}
            </h4>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm hover:text-gold transition-colors duration-300"
                  >
                    {t(item.label)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white text-sm font-medium tracking-[0.08em] uppercase mb-6">
              {t(UI.footer.contactInfo)}
            </h4>
            <div className="space-y-3 text-sm">
              {address.map((line, i) => <p key={i}>{line}</p>)}
              <div className="w-8 h-[1px] bg-white/20 my-4" />
              <p>02-1234-5678</p>
              <p>contact@jungkim.law</p>
              <div className="w-8 h-[1px] bg-white/20 my-4" />
              <p>{t(UI.contact.hours)}</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <p>© 2026 {t(FIRM_NAME)}. {t(UI.footer.copyright)}</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white/60 transition-colors">
              {t(UI.footer.privacy)}
            </a>
            <a href="#" className="hover:text-white/60 transition-colors">
              {t(UI.footer.terms)}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
