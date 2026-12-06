const KEY = 'portfolio.locale';
export const DEFAULT_LOCALE = 'en';
export const LOCALES = Object.freeze(['en', 'ru', 'kk']);
export function isLocale(value) { return LOCALES.includes(value); }
export function readLocale() {
  try {
    const value = window.localStorage.getItem(KEY);
    return isLocale(value) ? value : DEFAULT_LOCALE;
  } catch { return DEFAULT_LOCALE; }
}
export function saveLocale(locale) {
  if (!isLocale(locale)) return false;
  try { window.localStorage.setItem(KEY, locale); return true; }
  catch { return false; }
}
