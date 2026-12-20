/* CyberShield AI PWA: offline support + install prompt (same-origin only, zero telemetry) */
(function(){
  var labels={ar:"تثبيت التطبيق",en:"Install app",nl:"App installeren"};
  var btn=document.getElementById("installApp");
  var deferred=null;
  function setLabel(){ if(btn) btn.textContent=labels[document.documentElement.lang]||labels.en; }
  setLabel();
  new MutationObserver(setLabel).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  var standalone=window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===true;
  window.addEventListener("beforeinstallprompt",function(e){
    e.preventDefault(); deferred=e;
    if(btn&&!standalone) btn.hidden=false;
  });
  if(btn) btn.addEventListener("click",function(){
    if(!deferred) return;
    deferred.prompt();
    deferred.userChoice.then(function(){ deferred=null; btn.hidden=true; });
  });
  window.addEventListener("appinstalled",function(){ deferred=null; if(btn) btn.hidden=true; });
  if("serviceWorker" in navigator && (location.protocol==="https:"||location.hostname==="localhost"||location.hostname==="127.0.0.1")){
    window.addEventListener("load",function(){
      navigator.serviceWorker.register("sw.js",{scope:"./"}).catch(function(){/* offline support unavailable; app still works online */});
    });
  }
})();
