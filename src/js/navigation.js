import {content} from './content.js';
import {createRouteMotion} from './motion.js';
import {bindTouchMenu} from './touch-menu.js';
export function initNavigation(){
 const views=[...document.querySelectorAll('[data-route]')];
 const links=[...document.querySelectorAll('[data-menu-item]')];
 const back=document.getElementById('back-control'), footer=document.getElementById('screen-footer');
 const description=document.getElementById('menu-description');
 const confirm=document.getElementById('menu-confirm');
 const playMotion=createRouteMotion();
 const routes=new Set(views.map(view=>view.dataset.route));
 let active='menu', selected=0;
 function routeFromHash(){const match=location.hash.match(/^#(?:\/|view-)([a-z]+)$/);return match&&routes.has(match[1])?match[1]:'menu';}
 function selectMenu(index,focus=false){
  selected=(index+links.length)%links.length;
  links.forEach((link,i)=>{link.classList.toggle('is-selected',i===selected);});
  const key='desc_'+links[selected].dataset.routeLink;
  description.dataset.i18n=key;description.textContent=(content[document.documentElement.lang]??content.en)[key];
  if(focus)links[selected].focus({preventScroll:true});
 }
 function render(focus=false){
  const next=routeFromHash(); const previous=active; active=next;
  if(previous!=='menu'&&next==='menu'){const i=links.findIndex(l=>l.dataset.routeLink===previous);if(i>=0)selectMenu(i);}
  for(const view of views)view.hidden=view.dataset.route!==active;
  back.hidden=footer.hidden=active==='menu';
  if(previous!==active)playMotion(active);
  window.scrollTo(0,0);
  if(focus){if(active==='menu')links[selected].focus({preventScroll:true});else document.querySelector(`[data-route="${active}"] h1`)?.focus({preventScroll:true});}
 }
 for(const link of document.querySelectorAll('a[href^="#view-"]')){
  const route=link.getAttribute('href').slice(6);if(routes.has(route))link.href='#/'+route;
 }
 links.forEach((link,i)=>{link.addEventListener('pointerenter',()=>selectMenu(i));link.addEventListener('focus',()=>selectMenu(i));link.addEventListener('click',()=>selectMenu(i));});
 bindTouchMenu(document.querySelector('.game-menu'),links,selectMenu,()=>selected);
 confirm.hidden=false;confirm.addEventListener('click',()=>links[selected].click());
 window.addEventListener('hashchange',()=>{if(location.hash==='#main')return;render(true);});
 document.addEventListener('keydown',event=>{
  if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||event.defaultPrevented)return;
  if(event.target instanceof HTMLElement&&event.target.matches('input,select,textarea,[contenteditable]'))return;
  if(event.key==='Escape'&&active!=='menu'){event.preventDefault();location.hash='#/menu';return;}
  if(event.target instanceof HTMLElement&&event.target.matches('button'))return;
  if(active!=='menu')return;
  if(['ArrowDown','ArrowRight','ArrowUp','ArrowLeft'].includes(event.key)){event.preventDefault();selectMenu(selected+(['ArrowDown','ArrowRight'].includes(event.key)?1:-1),true);}
  else if(event.key==='Enter'&&(event.target===document.body||event.target===document.getElementById('main')||event.target===document.getElementById('menu-heading'))){event.preventDefault();links[selected].click();}
 });
 document.addEventListener('portfolio:locale',()=>selectMenu(selected));
 document.querySelector('.skip-link').addEventListener('click',event=>{event.preventDefault();document.getElementById('main').focus();});
 document.documentElement.classList.add('js');selectMenu(0);render();
}
