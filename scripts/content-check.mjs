import {readFile,stat,readdir} from "node:fs/promises";
import {resolve,extname} from "node:path";
import {createHash} from "node:crypto";
import {parse} from "yaml";
import sharp from "sharp";
import {blogSchema,resourceSchema} from "../src/content/schemas.ts";
const root=process.cwd();
const hash=b=>createHash("sha256").update(b).digest("hex");
const manifest=JSON.parse(await readFile("docs/migration-manifest.json","utf8"));
const photos=JSON.parse(await readFile("src/data/photos.json","utf8"));
const errors=[];const assert=(ok,message)=>{if(!ok)errors.push(message);};
async function walk(dir){const files=[];for(const entry of await readdir(dir,{withFileTypes:true}).catch(()=>[])){const path=dir+"/"+entry.name;if(entry.isDirectory())files.push(...await walk(path));else files.push(path);}return files;}
const blogs=(await walk("src/content/blog")).filter(f=>/\.mdx?$/.test(f)).sort();
const expected=manifest.retained.map(p=>p.path).sort();
assert(JSON.stringify(blogs)===JSON.stringify(expected),"Exactly the four approved blog files must remain.");
const resources=(await walk("src/content/resources")).filter(f=>/\.mdx?$/.test(f));
const ids=new Set([...blogs.map(p=>p.replace("src/content/blog/","").replace(/\.mdx?$/,"")),...resources.map(p=>"resources/"+p.replace("src/content/resources/","").replace(/\.mdx?$/,""))]);
const seen=new Set();
async function localAsset(path,file){assert(path.startsWith("/")&&!path.split("/").includes(".."),file+": unsafe path");const actual=resolve("public"+path);assert(actual.startsWith(root+"/public/"),file+": asset outside public");try{await stat(actual);}catch{assert(false,file+": missing "+path);}}
for(const file of [...blogs,...resources]){
 try{
  const text=await readFile(file,"utf8");const match=text.match(/^---\r?\n([\s\S]*?)\r?\n---([\s\S]*)$/);assert(!!match,file+": missing frontmatter");if(!match)continue;
  const data=(blogs.includes(file)?blogSchema:resourceSchema).parse(parse(match[1]));
  for(const id of data.related)assert(ids.has(id),file+": missing related ID "+id);
  if(data.cover)await localAsset(data.cover.path,file);
  if("ogImage" in data&&data.ogImage)await localAsset(data.ogImage,file);
  if(blogs.includes(file)){
    const original=manifest.retained.find(p=>p.path===file);
    assert(data.title===original.title,file+": retained title changed");assert(data.pubDatetime.toISOString().slice(0,10)===original.published,file+": retained date changed");
    assert(hash(Buffer.from(match[2]))===original.bodySha256,file+": retained body changed");
    for(const evidence of data.evidence)assert(data.sources.some(s=>s.id===evidence),file+": unresolved evidence ID");
  }else{
    assert(file.replace("src/content/resources/","").replace(/\.mdx?$/,"")===data.slug,file+": slug must match content filename");
    assert(!seen.has(data.slug),file+": duplicate resource slug");seen.add(data.slug);
    assert(data.updated?data.updated>=data.published:true,file+": update predates publication");
    assert(data.updated?!!data.updatedReason:true,file+": update needs correction/version reason");
    assert(match[2].trim().length>40,file+": substantive HTML summary required");
    for(const a of data.artifacts){
      assert(a.path.startsWith("/downloads/"+data.slug+"/"+data.version+"/"),file+": artifact path/version mismatch");
      await localAsset(a.path,file);
      const bytes=await readFile("public"+a.path);assert(bytes.byteLength===a.bytes,file+": incorrect measured bytes");assert(hash(bytes)===a.checksum,file+": checksum mismatch");
      const extensions={"application/pdf":".pdf","text/csv":".csv","text/plain":".txt","application/json":".json","application/zip":".zip","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":".xlsx"};
      assert(extname(a.path)===extensions[a.mime],file+": MIME/extension mismatch");
      if(a.mime==="application/pdf")assert(bytes.subarray(0,5).toString()==="%PDF-",file+": invalid PDF signature");
      if(a.mime.includes("zip")||a.mime.includes("spreadsheetml"))assert(bytes[0]===80&&bytes[1]===75,file+": invalid ZIP signature");
      if(a.mime==="application/json")JSON.parse(bytes.toString("utf8"));
      if(a.mime.startsWith("text/"))new TextDecoder("utf-8",{fatal:true}).decode(bytes);
      assert(!/PRIVATE KEY|AKIA[A-Z0-9]{16}|sk_live_|re_[A-Za-z0-9]{30}/.test(bytes.toString("utf8")),file+": suspected secret in artifact");
    }
  }
  for(const m of match[2].matchAll(/!?\[[^\]]*\]\(([^\s)]+)(?:\s+"[^"]*")?\)/g)){
    const url=m[1];assert(!/^(javascript|data|file):/i.test(url),file+": unsafe link");
    if(url.startsWith("/")&&!url.startsWith("//")&&(/\.[a-z0-9]+(?:#.*)?$/i.test(url)||url.startsWith("/downloads/")||url.startsWith("/assets/")))await localAsset(url.split("#")[0],file);
  }
 }catch(e){errors.push(file+": "+e.message);}
}
assert(manifest.photos.length===20&&photos.length===20,"All 20 original photographs must be inventoried.");
for(const p of manifest.photos){
 try{
  assert(hash(await readFile(p.original))===p.sha256,p.original+": original bytes changed");
  const entry=photos.find(f=>f.original===p.original);assert(!!entry&&(entry.excluded||!!entry.placements),p.original+": missing placement");
  for(const d of entry.derivatives){
    const bytes=await readFile("public"+d.path);const m=await sharp(bytes).metadata();
    assert(m.width===d.width&&m.height===d.height,p.original+": derivative dimensions mismatch");
    assert(!m.exif&&!m.iptc&&!m.xmp,p.original+": derivative leaks metadata");
  }
 }catch(e){errors.push(p.original+": "+e.message);}
}
for(const path of ["src/pages/credentials.astro","src/data/cv.ts","src/pages/api/likes/[slug].ts"])assert(!await stat(path).catch(()=>null),path+" must be removed.");
const contract=await readFile("docs/contract/02-MIGRATION.md","utf8");
const removed=[...contract.split("## Delete permanently")[1].split("## Photo inventory")[0].matchAll(/`src\/content\/blog\/([^\`]+)\.mdx`/g)].map(m=>m[1]);
const built=process.argv.includes("--built");
if(built){
 const out=".vercel/output/static";const files=await walk(out);assert(files.some(p=>p.endsWith("/pagefind/pagefind.js")),"Deployment artifact must include Pagefind.");
 const htmlFiles=files.filter(f=>f.endsWith(".html"));
 assert(htmlFiles.filter(f=>f.includes("/posts/2025/")).length===4,"Artifact must have four approved articles.");
 const htmlMap=new Map(await Promise.all(htmlFiles.map(async f=>[f,await readFile(f,"utf8")])));
 const textFiles=files.filter(f=>/\.(html|xml|js|json|txt|css)$/.test(f));
 for(const file of textFiles){
   const text=await readFile(file,"utf8");
   for(const slug of removed)assert(!text.includes(slug),file+": removed article reference "+slug);
   assert(!/\/credentials(?:[\/"?#]|$)/.test(text),file+": credentials reference");
   assert(!/newsletter-placeholder/.test(text),file+": placeholder signup");
 }
 const internal=[];
 for(const [file,html]of htmlMap){
   for(const excluded of photos.filter(p=>p.excluded))assert(!html.includes(excluded.original.slice(6))&&!html.includes(excluded.original.split("/").at(-1).replace(/\.[^.]+$/,"")+"-"),file+": excluded photo reused");
   assert((html.match(/<h1(?:\s|>)/g)??[]).length===1,file+": needs one H1");
   assert(html.includes('rel="canonical"')&&html.includes('property="og:image"'),file+": missing canonical/OG");
   for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)){
     let href=m[1].replaceAll("&amp;","&");if(/^(https?:\/\/)/.test(href)&&!href.startsWith("https://omoshola.me/"))continue;
     if(/^(mailto:|data:|tel:)/.test(href))continue;
     const u=new URL(href,"https://omoshola.me/"+file.slice(out.length+1).replace(/index\.html$/,""));
     if(u.pathname.startsWith("/api/"))continue;
     let path=out+decodeURIComponent(u.pathname);const st=await stat(path).catch(()=>null);
     if(st?.isDirectory())path+="/index.html";
     const present=await stat(path).catch(()=>null);assert(!!present,file+": broken internal link "+href);internal.push(href);
     if(present&&u.hash&&path.endsWith(".html")){
       const target=htmlMap.get(path)??await readFile(path,"utf8");
       assert(target.includes('id="'+decodeURIComponent(u.hash.slice(1))+'"'),file+": missing anchor "+href);
     }
   }
   for(const m of html.matchAll(/<img\b[^>]*>/g))assert(/\balt="[^"]*"/.test(m[0])&&/\bwidth="/.test(m[0])&&/\bheight="/.test(m[0]),file+": image needs alt/dimensions");
 }
 const sitemap=await readFile(out+"/sitemap-0.xml","utf8");for(const p of manifest.retained)assert(sitemap.includes("/posts/"+p.path.replace("src/content/blog/","").replace(".md","")+"/"),"Retained URL missing in sitemap");
 assert(!sitemap.includes("/search/")&&!sitemap.includes("/newsletter/")&&!sitemap.includes("/404"),"Nonindexable routes in sitemap");
 console.log("Validated "+htmlFiles.length+" HTML pages and "+internal.length+" internal asset/link references.");
}
if(errors.length){console.error(errors.join("\n"));process.exit(1);}
console.log("PASS: four retained bodies/titles/dates, deletion allowlist, 20 original hashes, derivatives, schemas, artifacts"+(built?", deployment artifact":"")+".");
