// Scoped menu gestures. Native taps and page scrolling remain available.
export function bindTouchMenu(nav,links,select,getSelected){
 let start=null, suppressUntil=0;
 nav.addEventListener('touchstart',event=>{
  if(event.touches.length!==1){start=null;return;}
  suppressUntil=0;const finger=event.touches[0];start={x:finger.clientX,y:finger.clientY,scroll:window.scrollY};
 },{passive:true});
 nav.addEventListener('touchend',event=>{
  if(!start||event.changedTouches.length!==1){start=null;return;}
  const finger=event.changedTouches[0],dx=finger.clientX-start.x,dy=finger.clientY-start.y;
  const scrolled=Math.abs(window.scrollY-start.scroll)>8;
  start=null;
  if(scrolled||Math.max(Math.abs(dx),Math.abs(dy))<38)return;
  suppressUntil=performance.now()+450;
  if(Math.abs(dy)>Math.abs(dx)*1.15){select(getSelected()+(dy>0?1:-1));return;}
  // Horizontal gesture selects the adjacent option without accidentally opening it.
  if(Math.abs(dx)>Math.abs(dy)*1.15)select(getSelected()+(dx<0?1:-1));
 },{passive:true});
 nav.addEventListener('touchcancel',()=>{start=null;},{passive:true});
 nav.addEventListener('click',event=>{
  if(event.isTrusted&&performance.now()<suppressUntil){event.preventDefault();event.stopPropagation();suppressUntil=0;}
 },true);
}
