import http from "node:http";
import {readFile,stat} from "node:fs/promises";
import {resolve,extname} from "node:path";
import {createReadStream} from "node:fs";
import {pathToFileURL} from "node:url";
const port=Number(process.env.PORT??4321);
const root=resolve(".vercel/output/static");
const routes=JSON.parse(await readFile(".vercel/output/config.json","utf8")).routes;
const functions=routes.filter(r=>r.dest==="_render");
const redirects=routes.filter(r=>[301,302,307,308].includes(r.status)&&r.headers?.Location);
const headers=JSON.parse(await readFile(".vercel/output/security-headers.json","utf8"));
// Preview always fails closed, even if the shell happens to contain production keys.
process.env.VERCEL_ENV="preview";
process.env.SITE_URL="http://127.0.0.1:"+port;
const {default:handler}=await import(pathToFileURL(resolve(".vercel/output/functions/_render.func/dist/server/entry.mjs")));
const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".mjs":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json",".xml":"application/xml",".txt":"text/plain; charset=utf-8",".svg":"image/svg+xml",".webp":"image/webp",".jpg":"image/jpeg",".jpeg":"image/jpeg",".png":"image/png",".woff":"font/woff",".wasm":"application/wasm",".pdf":"application/pdf",".pf_fragment":"application/octet-stream",".pf_index":"application/octet-stream",".pf_meta":"application/octet-stream"};
const server=http.createServer(async(req,res)=>{
 try{
  for(const [key,value]of Object.entries(headers))res.setHeader(key,value);
  const url=new URL(req.url,"http://127.0.0.1:"+port);const pathname=decodeURIComponent(url.pathname);
  if(pathname.includes("\0")){res.writeHead(400);res.end();return;}
  if(pathname!=="/"&&!extname(pathname)&&!pathname.endsWith("/")){res.writeHead(308,{Location:pathname+"/"+url.search});res.end();return;}
  for(const rule of redirects){const expression=new RegExp(rule.src);if(expression.test(pathname)){res.writeHead(rule.status,{Location:pathname.replace(expression,rule.headers.Location)+url.search});res.end();return;}}
  if(functions.some(rule=>new RegExp(rule.src).test(pathname))){
    req.headers["x-forwarded-for"]=req.socket.remoteAddress??"127.0.0.1";
    await handler(req,res);return;
  }
  if(req.method!=="GET"&&req.method!=="HEAD"){res.writeHead(405,{Allow:"GET, HEAD"});res.end();return;}
  let path=resolve(root,"."+pathname);
  if(!path.startsWith(root+"/")&&path!==root){res.writeHead(400);res.end();return;}
  let info=await stat(path).catch(()=>null);if(info?.isDirectory()){path+="/index.html";info=await stat(path).catch(()=>null);}
  if(!info?.isFile()){path=root+"/404.html";res.statusCode=404;}
  res.setHeader("Content-Type",types[extname(path)]??"application/octet-stream");
  if(req.method==="HEAD"){res.end();return;}
  const stream=createReadStream(path);
  stream.on("error",()=>{if(!res.headersSent)res.writeHead(503);if(!res.writableEnded)res.end("Preview is rebuilding. Please refresh.");});
  stream.pipe(res);
 }catch{if(!res.headersSent)res.writeHead(500);res.end("Preview server error.");}
});
server.listen(port,"127.0.0.1",()=>console.log("Vercel artifact preview: http://127.0.0.1:"+port+" (audience integrations disabled)"));
