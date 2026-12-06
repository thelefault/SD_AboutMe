// Independent CSS-driven transition choreography; no animation library.
export function createRouteMotion(){
 const layer=document.querySelector('.route-fx');
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 let cleanup;
 function stop(){clearTimeout(cleanup);layer.classList.remove('play');}
 preference.addEventListener('change',()=>{if(preference.matches)stop();});
 return function play(route){
  stop();if(preference.matches)return;
  layer.dataset.effect=['skills','education'].includes(route)?'vertical':['menu','contact'].includes(route)?'reverse':'diagonal';
  // Flush the previous animation to allow repeated quick navigation.
  void layer.offsetWidth;
  layer.classList.add('play');
  cleanup=setTimeout(stop,520);
 };
}
