function initForms(){
  document.querySelectorAll<HTMLFormElement>("form[data-audience]").forEach(form=>{
    if(form.dataset.ready)return;form.dataset.ready="true";
    form.addEventListener("submit",async e=>{
      e.preventDefault();if(!form.reportValidity())return;
      const btn=form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
      const status=form.querySelector<HTMLElement>('[data-form-status]')!;
      const previous=btn.textContent;btn.disabled=true;btn.textContent="Sending…";status.textContent="";
      try{
        const body=new URLSearchParams();
        new FormData(form).forEach((v,k)=>{if(typeof v==="string")body.append(k,v);});
        const response=await fetch(form.action,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded",Accept:"application/json"},body});
        const result=await response.json().catch(()=>null);status.textContent=typeof result?.message==="string"?result.message:"Unable to process this request. Please try again, or use the contact page.";
        if(response.ok)form.reset();
      }catch{status.textContent="Unable to connect. Please try again, or use the contact page.";}
      finally{btn.disabled=false;btn.textContent=previous;}
    });
  });
}
initForms();document.addEventListener("astro:page-load",initForms);
