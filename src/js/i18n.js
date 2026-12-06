import {content} from './content.js';
import {DEFAULT_LOCALE,isLocale,readLocale,saveLocale} from './preferences.js';
export function initLocalization(){
 const select=document.getElementById('locale'), control=document.getElementById('locale-control');
 function apply(requested,persist=false){
  const locale=isLocale(requested)?requested:DEFAULT_LOCALE;
  const dictionary=content[locale];
  for(const node of document.querySelectorAll('[data-i18n]')){const value=dictionary[node.dataset.i18n]??content.en[node.dataset.i18n];if(typeof value==='string')node.textContent=value;}
  for(const [attribute,key] of [['aria-label','i18nAria'],['alt','i18nAlt']]){
   for(const node of document.querySelectorAll(key==='i18nAria'?'[data-i18n-aria]':'[data-i18n-alt]')){const value=dictionary[node.dataset[key]]??content.en[node.dataset[key]];if(typeof value==='string')node.setAttribute(attribute,value);}
  }
  document.documentElement.lang=locale; document.title=dictionary.pageTitle;
  document.querySelector('meta[name="description"]').content=dictionary.metaDescription;
  select.value=locale; if(persist)saveLocale(locale);
  document.dispatchEvent(new CustomEvent('portfolio:locale',{detail:locale}));
 }
 apply(readLocale()); select.addEventListener('change',()=>apply(select.value,true));control.hidden=false;
}
