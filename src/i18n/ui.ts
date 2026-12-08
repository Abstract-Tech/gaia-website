import en from "./en.json";

export const ui = { en } as const;

export type Locale = keyof typeof ui;
export type Translations = (typeof ui)[Locale];

export function getTranslations(locale: Locale = "en"): Translations {
  return ui[locale];
}
