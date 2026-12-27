"use strict";
/* Android TV: play with the remote's arrows and OK button.
   The Android app opens index.html#tv on a TV. Phones, tablets and browsers never switch this on.
   To try it in a browser on a PC, open index.html#tv and use the arrow keys and Enter. */
window.TV=location.hash=="#tv";
if(TV)(()=>{
  const app=document.getElementById("app"),ITEMS='button,input,[tabindex="0"]',DIR={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
  document.documentElement.classList.add("tv");
  const $=s=>app.querySelector(s),popup=()=>$(".popup:not([hidden])");
  const seen=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!="hidden"&&!e.disabled};
  const items=()=>[...(popup()||app).querySelectorAll(ITEMS)].filter(seen);
  let last=null,page=null,pressed=0,offered=null,waiting=0;
  const held=()=>{const a=document.activeElement;return a&&a!=document.body&&app.contains(a)&&seen(a)&&(!popup()||popup().contains(a))?a:null};
  function focus(e,smooth){
    if(!e)return;e.focus({preventScroll:true});
    const box=e.closest(".parent,.jump,.main,.shelf,.mygarden");if(box&&(box.scrollHeight>box.clientHeight+2||box.scrollWidth>box.clientWidth+2))e.scrollIntoView({block:"center",inline:"center",behavior:smooth?"smooth":"auto"});
  }
  /* how far e is from the box r when going one way; Infinity when it is not that way */
  function away(r,e,[x,y],wide){
    const b=e.getBoundingClientRect(),cx=b.left+b.width/2-r.left-r.width/2,cy=b.top+b.height/2-r.top-r.height/2,on=x?cx*x:cy*y,gap=x?Math.max(0,b.top-r.bottom,r.top-b.bottom):Math.max(0,b.left-r.right,r.left-b.right),off=Math.abs(x?cy:cx);
    return on<8||!wide&&on<off*.35?Infinity:on+gap*2+off*.4;
  }
  const best=(list,score)=>{let b=null,s=Infinity;for(const e of list){const v=score(e);if(v<s){s=v;b=e}}return b};
  const near=r=>best(items(),e=>{const b=e.getBoundingClientRect();return Math.hypot(b.left+b.width/2-r.left-r.width/2,b.top+b.height/2-r.top-r.height/2)});
  /* where to begin on a new screen: the task itself, never the Back button when there is something else */
  function start(){
    const all=items(),pick=s=>all.find(e=>e.matches(s));
    return popup()?all[0]:pick(".stop.now")||pick(".carry")||pick(".main *:not(.mcue):not(.cue):not(.cue2):not(.tsign):not(.twob):not(.stn):not(.pal):not(.car):not(.tw):not(.cheer)")||pick(".parent *")||pick(".go")||pick(".main *")||all.find(e=>!e.matches(".back"))||all[0];
  }
  function settle(){
    waiting=0;const p=$(".main,.front,.parent"),fresh=p!=page;page=p;
    if(fresh){last=null;offered=null;const g=$(".go");if(g&&seen(g))offered=g}
    if(!held())focus(!fresh&&last&&!popup()?near(last):start());
    /* when the task is done, go to the Next button, unless the child is still busy */
    const g=$(".go");if(g&&seen(g)&&g!=offered&&!$(".sheet")){offered=g;const t=pressed;setTimeout(()=>{if(g.isConnected&&seen(g)&&pressed==t&&!popup())focus(g)},900)}
    const h=held();if(h)last=h.getBoundingClientRect();
  }
  const soon=()=>{if(!waiting)waiting=requestAnimationFrame(settle)};
  new MutationObserver(soon).observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden","class"]});
  document.addEventListener("focusin",e=>{last=e.target.getBoundingClientRect()});
  /* the OK button may arrive under another name: call it Enter. A held OK button counts once, so it cannot press something on the next screen */
  document.addEventListener("keydown",e=>{pressed++;if(e.keyCode==13&&e.key!="Enter")Object.defineProperty(e,"key",{value:"Enter"});if(e.key=="Enter"&&e.repeat){e.preventDefault();e.stopPropagation()}},true);
  document.addEventListener("keydown",e=>{
    const d=DIR[e.key];if(!d||e.defaultPrevented)return;
    const h=held();if(h&&h.matches("input")&&d[0])return;
    e.preventDefault();if(!h){focus(start());return}
    const r=h.getBoundingClientRect(),all=items().filter(x=>x!=h),to=h.matches(".back")&&d[0]>0&&all.find(x=>x.matches(".book,.t-tostory"))||best(all,x=>away(r,x,d))||best(all,x=>away(r,x,d,true));
    if(to)focus(to,!e.repeat);else{const s=$(".parent");if(s&&d[1])s.scrollBy({top:d[1]*140})}
  });
  /* Back closes an open box first */
  addEventListener("load",()=>{const back=window.appBack;window.appBack=()=>{const p=popup();if(p){p.hidden=true;return true}return back()};soon()});
})();
