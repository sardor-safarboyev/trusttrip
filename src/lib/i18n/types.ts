export type Lang = "uz" | "en";

export const DEFAULT_LANG: Lang = "uz";
export const LANG_STORAGE_KEY = "trusttrip:lang";
export const LANG_COOKIE = "trusttrip_lang";

export function isLang(value: unknown): value is Lang {
  return value === "uz" || value === "en";
}
