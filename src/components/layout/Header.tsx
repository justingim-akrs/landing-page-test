"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { NAV_ITEMS, FIRM_LOGO_TEXT, UI } from "@/lib/constants";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";

function smoothScrollTo(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) {
    const headerOffset = 80;
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, toggleLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)]"
            : "bg-transparent"
        )}
      >
        <div className="content-container flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex flex-col leading-tight">
            <span
              className={cn(
                "text-xl font-bold tracking-tight transition-colors duration-500",
                scrolled ? "text-charcoal" : "text-white"
              )}
              style={{ fontFamily: "var(--font-noto-serif-kr)" }}
            >
              {t(FIRM_LOGO_TEXT)}
            </span>
            <span
              className={cn(
                "text-[10px] font-medium tracking-[0.2em] uppercase transition-colors duration-500",
                scrolled ? "text-gold" : "text-gold-light"
              )}
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Jung & Kim
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollTo(item.href);
                }}
                className={cn(
                  "relative text-[13px] font-medium tracking-[0.08em] uppercase transition-colors duration-300 group cursor-pointer",
                  scrolled
                    ? "text-dark-gray hover:text-charcoal"
                    : "text-white/80 hover:text-white"
                )}
              >
                {t(item.label)}
                <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}

            {/* Language Toggle */}
            <button
              onClick={toggleLang}
              className={cn(
                "text-[13px] font-medium tracking-[0.08em] transition-colors duration-300 ml-4 flex items-center gap-1",
                scrolled ? "text-dark-gray" : "text-white/60"
              )}
            >
              <span className={lang === "kr" ? "text-gold" : ""}>KO</span>
              <span className="opacity-30">|</span>
              <span className={lang === "en" ? "text-gold" : ""}>EN</span>
            </button>
          </nav>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden flex flex-col gap-1.5 p-2"
            aria-label={t(UI.header.menuLabel)}
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className={cn(
                  "block h-[2px] w-6 transition-colors duration-500",
                  scrolled ? "bg-charcoal" : "bg-white"
                )}
                animate={
                  mobileOpen
                    ? i === 0
                      ? { rotate: 45, y: 8 }
                      : i === 1
                        ? { opacity: 0 }
                        : { rotate: -45, y: -8 }
                    : { rotate: 0, y: 0, opacity: 1 }
                }
                transition={{ duration: 0.3 }}
              />
            ))}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-navy-deep flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-8">
              {NAV_ITEMS.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    setTimeout(() => smoothScrollTo(item.href), 350);
                  }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
                  className="text-white text-2xl font-medium tracking-[0.05em]"
                  style={{ fontFamily: "var(--font-noto-serif-kr)" }}
                >
                  {t(item.label)}
                </motion.a>
              ))}

              {/* Mobile Language Toggle */}
              <motion.button
                onClick={toggleLang}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-white/60 text-sm tracking-[0.1em] mt-4 flex items-center gap-2"
              >
                <span className={lang === "kr" ? "text-gold" : ""}>KO</span>
                <span className="opacity-30">|</span>
                <span className={lang === "en" ? "text-gold" : ""}>EN</span>
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
