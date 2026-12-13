// Preserve the existing theme preference; work even when in-app storage is unavailable.
(function () {
  let saved;
  try { saved=localStorage.getItem("theme"); } catch {}
  const media=window.matchMedia("(prefers-color-scheme: dark)");
  let theme=saved==="light"||saved==="dark"?saved:(media.matches?"dark":"light");
  function apply(){
    document.documentElement.dataset.theme=theme;
    document.documentElement.style.colorScheme=theme;
    const btn=document.getElementById("theme-btn");
    if(btn) btn.setAttribute("aria-label",theme==="dark"?"Switch to light theme":"Switch to dark theme");
    const meta=document.querySelector('meta[name="theme-color"]');
    if(meta) meta.content=theme==="dark"?"#212737":"#fdfdfd";
  }
  function init(){
    apply();
    const btn=document.getElementById("theme-btn");
    if(!btn||btn.dataset.themeReady) return;
    btn.dataset.themeReady="true";
    btn.addEventListener("click",()=>{
      theme=theme==="dark"?"light":"dark"; saved=theme;
      try {localStorage.setItem("theme",theme);} catch {}
      apply();
    });
  }
  apply();
  document.addEventListener("DOMContentLoaded",init);
  document.addEventListener("astro:page-load",init);
  document.addEventListener("astro:after-swap",apply);
  media.addEventListener("change",()=>{if(!saved){theme=media.matches?"dark":"light";apply();}});
})();
