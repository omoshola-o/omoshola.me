import {readFile,writeFile,readdir} from "node:fs/promises";
import {createHash} from "node:crypto";
async function walk(path){const files=[];for(const e of await readdir(path,{withFileTypes:true})){const f=path+"/"+e.name;if(e.isDirectory())files.push(...await walk(f));else files.push(f);}return files;}
const out=".vercel/output";
const hashes=new Set();
for(const file of(await walk(out+"/static")).filter(p=>p.endsWith(".html"))){
 const html=await readFile(file,"utf8");
 for(const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)){
  if(!/\bsrc=/.test(m[1])&&m[2])hashes.add("'sha256-"+createHash("sha256").update(m[2]).digest("base64")+"'");
 }
}
const csp=["default-src 'self'","script-src 'self' 'wasm-unsafe-eval' "+[...hashes].join(" "),"style-src 'self' 'unsafe-inline'","img-src 'self' data:","font-src 'self'","connect-src 'self'","object-src 'none'","base-uri 'self'","frame-ancestors 'none'","form-action 'self'"].join("; ");
const headers={
 "Content-Security-Policy":csp,"X-Content-Type-Options":"nosniff","X-Frame-Options":"DENY",
 "Referrer-Policy":"strict-origin-when-cross-origin","Permissions-Policy":"camera=(), microphone=(), geolocation=()",
};
const config=JSON.parse(await readFile(out+"/config.json","utf8"));
config.routes??=[];
config.routes.unshift({src:"/.*",headers,continue:true});
await writeFile(out+"/config.json",JSON.stringify(config,null,2)+"\n");
await writeFile(out+"/security-headers.json",JSON.stringify(headers,null,2)+"\n");
console.log("Finalized Vercel artifact with hash-based script CSP and "+hashes.size+" inline hashes.");
