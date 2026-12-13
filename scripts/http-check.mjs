import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const base=process.env.PREVIEW_URL??"http://127.0.0.1:4321";
const migration=JSON.parse(await readFile("docs/migration-manifest.json","utf8"));
const contract=await readFile("docs/contract/02-MIGRATION.md","utf8");
const removed=[...contract.split("## Delete permanently")[1].split("## Photo inventory")[0].matchAll(/`src\/content\/blog\/([^\`]+)\.mdx`/g)].map(m=>m[1]);
let count=0;
const legacy=await fetch(base+"/collaborate/",{redirect:"manual"});assert.equal(legacy.status,308);assert.equal(legacy.headers.get("location"),"/contact/");count++;
for(const p of migration.retained){const slug=p.path.replace("src/content/blog/","").replace(".md","");const r=await fetch(base+"/posts/"+slug+"/");assert.equal(r.status,200);const html=await r.text();assert.ok(html.includes(p.title));count++;}
for(const slug of removed){assert.equal((await fetch(base+"/posts/"+slug+"/")).status,404);count++;}
for(const path of ["/privacy/","/credentials/","/resources/nonexistent/","/this-page-does-not-exist/"]){assert.equal((await fetch(base+path)).status,404);count++;}
for(const path of ["/","/links/","/resources/","/posts/","/field-notes/","/collaborate/","/contact/","/about/","/rss/","/search/","/rss.xml","/sitemap-index.xml","/pagefind/pagefind.js"]){
 const r=await fetch(base+path);assert.equal(r.status,200,path);assert.ok(r.headers.get("content-security-policy")?.includes("form-action 'self'"));assert.ok(r.headers.get("content-security-policy")?.includes("script-src 'self'"));count++;
}
assert.equal((await fetch(base+"/posts",{redirect:"manual"})).status,308);
for(const kind of ["subscribe","contact"]){
 const value=kind==="subscribe"?{email:"test@example.test",consent:true,privacyVersion:"2026-12-13"}:{name:"Test",email:"test@example.test",topic:"Test",message:"Isolated test request only"};
 const r=await fetch(base+"/api/"+kind+"/",{method:"POST",headers:{"Content-Type":"application/json",Origin:base},body:JSON.stringify(value)});
 assert.equal(r.status,503,kind);assert.equal(r.headers.get("cache-control"),"no-store");assert.ok(!(await r.text()).includes("test@example.test"));count++;
 const invalid=await fetch(base+"/api/"+kind+"/",{method:"POST",headers:{"Content-Type":"application/json",Origin:base},body:"{}"});assert.equal(invalid.status,400);count++;
 assert.equal((await fetch(base+"/api/"+kind+"/")).status,405);count++;
 const formValue={...value,consent:"yes"};
 const formResponse=await fetch(base+"/api/"+kind+"/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded",Origin:base},body:new URLSearchParams(formValue)});
 assert.equal(formResponse.status,503,"URL-encoded form must reach the handler");assert.ok(formResponse.headers.get("content-type").includes("application/json"));count++;
 const spoof=await fetch(base+"/api/"+kind+"/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded",Origin:"https://omoshola.me","x-forwarded-proto":"https","x-forwarded-host":"omoshola.me"},body:new URLSearchParams(formValue)});
 assert.equal(spoof.status,403);assert.ok(spoof.headers.get("content-type").includes("application/json"),"Trusted Vercel host must pass Astro check; the application rejects non-local origin in preview");count++;
}
console.log("PASS: "+count+" artifact HTTP routes, 15 removed URLs, retained stories, assets, security headers, API errors and canonical redirect.");
