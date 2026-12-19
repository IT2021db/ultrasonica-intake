import React, { createContext, useContext, useState } from "react";
import type { Language } from "../i18n/translations";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "PL",
  setLanguage: () => {},
});

function getSavedLanguage(): Language {
  const cookieLanguage = document.cookie
    .split("; ")
    .find((item) => item.startsWith("language="))
    ?.split("=")[1];

  if (cookieLanguage === "EN" || cookieLanguage === "PL") {
    return cookieLanguage;
  }

  return localStorage.getItem("language") === "EN" ? "EN" : "PL";
}

export const LanguageProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(getSavedLanguage);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);

    const isUltrasonicaDomain =
      window.location.hostname === "ultrasonica.eu" ||
      window.location.hostname.endsWith(".ultrasonica.eu");

    const domain = isUltrasonicaDomain ? "; Domain=.ultrasonica.eu" : "";
    const secure = window.location.protocol === "https:" ? "; Secure" : "";

    document.cookie = `language=${lang}; Path=/; Max-Age=31536000; SameSite=Lax${domain}${secure}`;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
