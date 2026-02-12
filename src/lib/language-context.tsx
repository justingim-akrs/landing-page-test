"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { Bilingual } from "@/types";

type Lang = "kr" | "en";

interface LanguageContextType {
  lang: Lang;
  toggleLang: () => void;
  t: (bilingual: Bilingual) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "kr",
  toggleLang: () => {},
  t: (b) => b.kr,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("kr");

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === "kr" ? "en" : "kr"));
  }, []);

  const t = useCallback((bilingual: Bilingual) => bilingual[lang], [lang]);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
