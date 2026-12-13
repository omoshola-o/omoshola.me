export async function copyText(value:string,address:HTMLElement,status:HTMLElement,success:string){
  try{await navigator.clipboard.writeText(value);status.textContent=success;}
  catch{
    const selection=window.getSelection();
    if(selection){const range=document.createRange();range.selectNodeContents(address);selection.removeAllRanges();selection.addRange(range);status.textContent="Selected. Use Copy from your browser menu.";}
    else status.textContent="Select and copy the address above.";
  }
}
