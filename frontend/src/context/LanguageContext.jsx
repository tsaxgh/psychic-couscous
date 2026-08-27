import { createContext, useCallback, useContext, useState } from "react";

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState("en");
  const pick = useCallback((obj) => (obj ? obj[lang] ?? obj.en ?? "" : ""), [lang]);
  return (
    <LanguageContext.Provider value={{ lang, setLang, pick }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
