function initContact(){
  const root=document.querySelector<HTMLElement>(".contact-page");if(!root||root.dataset.ready)return;root.dataset.ready="true";
  const copy=root.querySelector<HTMLButtonElement>("[data-copy-email]")!;
  const status=root.querySelector<HTMLElement>("[data-email-status]")!;
  const address=root.querySelector<HTMLElement>("[data-contact-email]")!;
  copy.hidden=false;
  copy.addEventListener("click",async()=>{
    try{await navigator.clipboard.writeText(copy.dataset.email!);status.textContent="Email address copied.";}
    catch{
      const selection=window.getSelection();
      if(selection){const range=document.createRange();range.selectNodeContents(address);selection.removeAllRanges();selection.addRange(range);status.textContent="Address selected. Use Copy from your browser menu.";}
      else status.textContent="Select and copy the address above.";
    }
  });
  const form=root.querySelector<HTMLFormElement>("form");if(!form)return;
  root.querySelectorAll<HTMLAnchorElement>("[data-contact-open]").forEach(link=>link.addEventListener("click",()=>{
    setTimeout(()=>form.querySelector<HTMLInputElement>("#contact-name")?.focus({preventScroll:true}),0);
  }));
}
initContact();document.addEventListener("astro:page-load",initContact);
