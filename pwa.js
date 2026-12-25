"use strict";
/* Saves the app on this device, once the home screen is there. With data saver on, sounds are saved only as they are played. A new version shows the next time a page is opened. */
if("serviceWorker" in navigator)addEventListener("load",async()=>{
  try{
    await navigator.serviceWorker.register("sw.js",{updateViaCache:"none"});
    const on=(await navigator.serviceWorker.ready).active;if(!(navigator.connection&&navigator.connection.saveData))on.postMessage("save-clips");
  }catch(e){}
});
