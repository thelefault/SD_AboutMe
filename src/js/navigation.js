import { content } from './content.js';

export function initNavigation() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-nav');
  const label = document.getElementById('menu-label');
  if (!toggle || !nav || !label) return;
  const mobile = window.matchMedia('(max-width: 767px)');
  function expanded(value) {
    nav.hidden = !value;
    toggle.setAttribute('aria-expanded', String(value));
    const key = value ? 'closeMenu' : 'openMenu';
    label.dataset.i18n = key;
    label.textContent = (content[document.documentElement.lang] || content.en)[key];
  }
  function sync() {
    const wasInNav = nav.contains(document.activeElement);
    toggle.hidden = !mobile.matches;
    expanded(!mobile.matches);
    if (mobile.matches && wasInNav) toggle.focus();
  }
  toggle.addEventListener('click', () => expanded(nav.hidden));
  nav.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || !mobile.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(link.hash.slice(1));
    expanded(false);
    target?.querySelector('h1, h2')?.focus({preventScroll:true});
  });
  nav.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobile.matches && !nav.hidden) {
      expanded(false); toggle.focus();
    }
  });
  mobile.addEventListener('change', sync);
  sync();
}
