import {readFileSync} from "node:fs";
const photos=JSON.parse(readFileSync(new URL("../src/data/photos.json",import.meta.url),"utf8"));
const escape=value=>String(value).replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;");
export default function remarkPhotos(){
  return tree=>{
    function visit(node){
      if(node.type==="image"){
        const photo=photos.find(p=>p.original==="public"+node.url);
        if(!photo) throw Error("Unmanifested article image: "+node.url);
        node.type="html";
        node.value=`<img src="${photo.derivatives[1].path}" srcset="${photo.derivatives.map(d=>d.path+" "+d.width+"w").join(", ")}" sizes="(max-width: 768px) calc(100vw - 32px), 736px" width="${photo.width}" height="${photo.height}" alt="${escape(node.alt)}" loading="lazy" decoding="async" />`;
      }
      node.children?.forEach(visit);
    }
    visit(tree);
  };
}
