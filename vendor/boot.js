(function(){
  function show(msg){
    var r=document.getElementById("root");
    if(r&&!r.childNodes.length){
      var p=document.createElement("pre");
      p.style.cssText="color:#fca5a5;background:#1e293b;padding:16px;margin:16px;border-radius:12px;white-space:pre-wrap;font-size:12px";
      p.textContent="Startup error: "+msg;
      r.appendChild(p);
    }
  }
  window.addEventListener("error",function(e){show(e.message||String(e.error||e))});
  window.addEventListener("unhandledrejection",function(e){show(String(e.reason||e))});
})();
