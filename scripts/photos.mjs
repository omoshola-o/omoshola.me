import sharp from "sharp";
import {readFile,writeFile,mkdir,rm} from "node:fs/promises";
import {createHash} from "node:crypto";
const migration=JSON.parse(await readFile("docs/migration-manifest.json","utf8"));
const placements={
  "omoshola-portrait-2026.png":["Personal portrait","/, /links/, /about/, social preview"],
  "omoshola-working-alt.jpg":["Personal desk scene","/resources/"],
  "omoshola-working.jpg":["Personal desk scene","/about/ (expandable scenes)"],
  "omoshola-focus.jpg":["Personal desk scene","/about/ (expandable scenes)"],
  "omoshola-thinking.jpg":["Personal desk scene","/about/ (expandable scenes)"],
};
await mkdir("public/images",{recursive:true});await mkdir("src/data",{recursive:true});
const result=[];
const excluded=new Set(["omoshola-avatar.jpg","omoshola-desk.jpg","omoshola-headshot.jpeg"]);
for(const photo of migration.photos){
  const original=await readFile(photo.original);
  if(createHash("sha256").update(original).digest("hex")!==photo.sha256) throw Error("Original changed: "+photo.original);
  const name=photo.original.split("/").at(-1);
  const stem=photo.original.slice(7).replace(/\.[^.]+$/,"").replaceAll("/","-");
  const derivatives=[];
  if(excluded.has(name)){
    for(const size of [320,800,1440]) await rm("public/images/"+stem+"-"+size+".webp",{force:true});
    result.push({...photo, excluded:true, reason:"Owner excluded this image from reuse on 2026-12-13", placements:[], derivatives:[]});
    continue;
  }
  for(const target of [320,800,1440]){
    const path=`/images/${stem}-${target}.webp`;
    const info=await sharp(original).rotate().resize({width:target,withoutEnlargement:true}).webp({quality:80}).toFile("public"+path);
    if(!derivatives.some(d=>d.width===info.width)) derivatives.push({path,width:info.width,height:info.height,bytes:info.size});
    else await rm("public"+path,{force:true});
  }
  const event=photo.original.match(/assets\/([^/]+)\//)?.[1];
  const context=placements[name]??[event+" event photograph","Retained article for "+event];
  const full=derivatives.at(-1);
  result.push({...photo,width:full.width,height:full.height,subject:context[0],context:context[0],
    rights:"Owner-supplied, previously published. No new releases evidenced; owner to review identifiable people before launch.",
    privacy:"No GPS IFD in baseline Pillow audit; EXIF exists in originals. Derivatives strip EXIF/IPTC/XMP. Originals remain unchanged at existing public paths.",
    placements:context[1],derivatives});
}
await writeFile("src/data/photos.json",JSON.stringify(result,null,2)+"\n");
console.log(`Preserved ${result.length} originals; 3 excluded from reuse. Generated metadata-free derivatives for 17.`);
