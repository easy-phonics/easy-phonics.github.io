"use strict";
/* Saves the app on this device, once the home screen is there. With data saver on, sounds are saved only as they are played. A new version only takes over while nobody has touched the screen yet, or the next time the app is opened. */
if("serviceWorker" in navigator)addEventListener("load",async()=>{
  let touched=false;for(const k of["pointerdown","keydown"])addEventListener(k,()=>touched=true,{capture:true,once:true});
  try{
    const reg=await navigator.serviceWorker.register("sw.js",{updateViaCache:"none"});
    if(reg.waiting&&reg.active&&!touched){
      navigator.serviceWorker.addEventListener("controllerchange",()=>{if(!touched)location.reload()},{once:true});
      reg.waiting.postMessage("take-over");return;
    }
    const on=(await navigator.serviceWorker.ready).active;if(!(navigator.connection&&navigator.connection.saveData))on.postMessage("save-clips");
  }catch(e){}
});
