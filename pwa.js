"use strict";
/* Saves the app on this device, once the home screen is there. With data saver on, sounds are saved only as they are played. A new version shows the next time a page is opened. */
if("serviceWorker" in navigator)addEventListener("load",async()=>{
  try{
    await navigator.serviceWorker.register("sw.js",{updateViaCache:"none"});
    const box=navigator.serviceWorker,reg=await box.ready;if(navigator.connection&&navigator.connection.saveData)return;
    const ask=()=>(box.controller||reg.active).postMessage("save-clips");box.addEventListener("message",e=>{if(e.data=="more")ask()});box.addEventListener("controllerchange",ask);ask();
  }catch(e){}
});
