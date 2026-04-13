import { create } from "zustand";
import { persist } from "zustand/middleware";
import translations, { type Language } from "../i18n/translations";

interface LangState {
  lang: Language;
  toggleLang: () => void;
  setLang: (lang: Language) => void;
}

export const useLangStore = create<LangState>()(
  persist(
    (set) => ({
      lang: "en",
      toggleLang: () =>
        set((state) => ({ lang: state.lang === "en" ? "hi" : "en" })),
      setLang: (lang) => set({ lang }),
    }),
    {
      name: "quickkirana-lang",
    },
  ),
);

/**
 * Traverses nested object using dot-notation key.
 * e.g. "catalog.search" → translations.en.catalog.search
 */
function getNestedValue(obj: Record<string, unknown>, key: string): string {
  const parts = key.split(".");
  let current: unknown = obj;
  for (const part of parts) {
    if (current == null || typeof current !== "object") return key;
    current = (current as Record<string, unknown>)[part];
  }
  return typeof current === "string" ? current : key;
}

export function useLang() {
  const { lang, toggleLang, setLang } = useLangStore();
  const t = (key: string): string => {
    return getNestedValue(
      translations[lang] as unknown as Record<string, unknown>,
      key,
    );
  };
  return { lang, t, toggleLang, setLang };
}
