import { content } from './content.js';
import { DEFAULT_LOCALE, isLocale, readLocale, saveLocale } from './preferences.js';

export function initLocalization() {
  const selector = document.getElementById('locale');
  const control = document.getElementById('locale-control');
  const description = document.querySelector('meta[name="description"]');
  if (!selector || !control || !description) return;
  const textNodes = [...document.querySelectorAll('[data-i18n]')];
  const ariaNodes = [...document.querySelectorAll('[data-i18n-aria]')];
  const keys = new Set([...Object.keys(content.en), ...textNodes.map(n => n.dataset.i18n), ...ariaNodes.map(n => n.dataset.i18nAria)]);
  function valid(locale) {
    return isLocale(locale) && [...keys].every(key => typeof content[locale]?.[key] === 'string' && content[locale][key].trim());
  }
  function apply(requested, persist = false) {
    const locale = valid(requested) ? requested : DEFAULT_LOCALE;
    if (!valid(locale)) return false;
    const dictionary = content[locale];
    // Capture the visible section before translation reflow; keep anchors and focus intact.
    const sections = [...document.querySelectorAll('main section[id]')];
    const active = sections.filter(n => n.getBoundingClientRect().bottom > 0 && n.getBoundingClientRect().top < window.innerHeight)
      .sort((a,b) => Math.abs(a.getBoundingClientRect().top) - Math.abs(b.getBoundingClientRect().top))[0];
    const previousTop = active?.getBoundingClientRect().top;
    for (const node of textNodes) node.textContent = dictionary[node.dataset.i18n];
    for (const node of ariaNodes) node.setAttribute('aria-label', dictionary[node.dataset.i18nAria]);
    document.documentElement.lang = locale;
    document.title = dictionary.pageTitle;
    description.content = dictionary.metaDescription;
    selector.value = locale;
    if (persist) {
      saveLocale(locale);
      if (active && previousTop !== undefined) {
        const delta = active.getBoundingClientRect().top - previousTop;
        if (Math.abs(delta) > 1) window.scrollBy({top: delta, behavior: 'instant'});
      }
    }
    return true;
  }
  if (!apply(readLocale())) return;
  selector.addEventListener('change', () => apply(selector.value, true));
  control.hidden = false;
}
