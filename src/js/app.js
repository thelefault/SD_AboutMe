import {initNavigation} from './navigation.js';
import {initLocalization} from './i18n.js';
import {initProjects} from './projects.js';
initLocalization();initProjects();initNavigation();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&matchMedia('(pointer:fine)').matches){
 const rays=document.querySelector('.rays');let scheduled=false,x=0,y=0;
 window.addEventListener('pointermove',event=>{x=(event.clientX/innerWidth-.5)*18;y=(event.clientY/innerHeight-.5)*12;if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{rays.style.setProperty('--px',`${x}px`);rays.style.setProperty('--py',`${y}px`);scheduled=false;});},{passive:true});
}
