"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type Lang = "de" | "en";
const KEY = "sql-fiae-lang";

type Ctx = { lang: Lang; chosen: boolean; setLang: (l: Lang) => void; tr: (de: string, en: string) => string };
const LangContext = createContext<Ctx>({ lang: "de", chosen: true, setLang: () => {}, tr: (de) => de });

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("de");
  const [chosen, setChosen] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved === "de" || saved === "en") setLangState(saved);
    else setChosen(false);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    localStorage.setItem(KEY, l);
    setLangState(l);
    setChosen(true);
  }, []);

  const tr = useCallback((de: string, en: string) => (lang === "en" ? en : de), [lang]);

  return <LangContext.Provider value={{ lang, chosen, setLang, tr }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);


export const pick = <T,>(lang: Lang, v: { de: T; en: T }) => v[lang];
