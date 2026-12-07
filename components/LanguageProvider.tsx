
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Language = "FR" | "EN";

type LanguageContextType = {
  lang: Language;
  setLang: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("FR");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("bks-language");

    if (savedLanguage === "FR" || savedLanguage === "EN") {
      setLangState(savedLanguage);
    }
  }, []);

  const setLang = (language: Language) => {
    setLangState(language);
    localStorage.setItem("bks-language", language);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage doit être utilisé à l'intérieur de LanguageProvider"
    );
  }

  return context;
}
