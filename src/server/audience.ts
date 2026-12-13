import {createHmac} from "node:crypto";
import type {AudienceConfig} from "./config.ts";
import {integrationReady} from "./config.ts";
import {subscribeProvider,contactProvider} from "./providers.ts";
import type {AudienceStore} from "./store.ts";
import {audienceStore} from "./store.ts";
type Dependencies={store?:AudienceStore;fetcher?:typeof fetch};
const emailPattern=/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const string=(v:unknown,max:number,min=0)=>typeof v==="string"&&v.trim().length>=min&&v.trim().length<=max&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(v)?v.trim():null;
const email=(v:unknown)=>{const s=string(v,254,3);return s&&emailPattern.test(s)&&!/[\r\n]/.test(s)?s.toLowerCase():null;};
const reply=(status:number,message:string)=>new Response(JSON.stringify({message}),{status,headers:{
  "Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff","X-Robots-Tag":"noindex",
  ...(status===429?{"Retry-After":"600"}:{}),
}});
async function readBody(request:Request){
  const limit=12288;
  if(Number(request.headers.get("content-length"))>limit) throw new Error("large");
  const type=request.headers.get("content-type")?.split(";")[0];
  if(type!=="application/json"&&type!=="application/x-www-form-urlencoded")throw Error("type");
  const reader=request.body?.getReader();if(!reader)throw Error("body");
  let size=0;const chunks:Uint8Array[]=[];
  while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>limit){await reader.cancel();throw Error("large");}chunks.push(value);}
  const bytes=new Uint8Array(size);let offset=0;for(const c of chunks){bytes.set(c,offset);offset+=c.length;}
  const text=new TextDecoder("utf-8",{fatal:true}).decode(bytes);
  const parsed=type==="application/json"?JSON.parse(text):Object.fromEntries(new URLSearchParams(text));
  if(!parsed||typeof parsed!=="object"||Array.isArray(parsed))throw Error("body");
  return parsed as Record<string,unknown>;
}
export function createAudienceHandlers(c:AudienceConfig,deps:Dependencies={}){
  const digest=(s:string)=>createHmac("sha256",c.rateSecret??"unconfigured").update(s).digest("hex");
  const fetcher=deps.fetcher??fetch;
  return async function handle(kind:"subscribe"|"contact",request:Request,clientAddress:string){
    if(request.method!=="POST")return reply(405,"Use POST.");
    let origin:string;try{origin=new URL(c.siteUrl).origin;}catch{return reply(503,"This service is unavailable.");}
    if(request.headers.get("origin")!==origin||request.headers.get("sec-fetch-site")==="cross-site")return reply(403,"Please submit this form from the website.");
    let data:Record<string,unknown>;
    try{data=await readBody(request);}catch{return reply(400,"Check the submitted form and try again.");}
    const address=email(data.email);
    const source=typeof data.source==="string"&&["home","links","post","newsletter","resource"].includes(data.source)?data.source:"newsletter";
    let contact:{name:string;email:string;topic:string;message:string;link:string}|undefined;
    if(kind==="subscribe"){
      if(!address||(data.consent!==true&&data.consent!=="yes")||data.privacyVersion!==c.privacyVersion)return reply(400,"Enter a valid email and agree to receive Worth Sharing.");
    }else{
      const name=string(data.name,100,1),topic=string(data.topic,120,1),message=string(data.message,5000,10),link=string(data.link??"",2048);
      if(!address||!name||!topic||!message||link===null||/[\r\n]/.test(name+topic))return reply(400,"Check your name, email, topic and message.");
      if(link){try{if(!["http:","https:"].includes(new URL(link).protocol))throw Error();}catch{return reply(400,"Use an http or https link.");}}
      contact={name,email:address,topic,message,link};
    }
    if(!integrationReady(c,kind))return reply(503,kind==="subscribe"?"Email signup is currently unavailable.":"The contact form is currently unavailable. Please use the contact page.");
    const store=deps.store??audienceStore(c);
    const day=new Date().toISOString().slice(0,10);
    const prefix="omoshola:audience:"+c.stage+":";
    const rateKey=prefix+"rate:"+digest(day+":"+kind+":"+clientAddress);
    const key=prefix+"request:"+digest(kind+":"+(kind==="subscribe"?address:JSON.stringify(contact))+":"+day);
    try{
      if(!await store.allow(rateKey))return reply(429,"Too many requests. Please try again in ten minutes.");
      if(data.website)return reply(400,"Unable to accept this request.");
      const claim=await store.claim(key);
      if(claim==="busy")return reply(503,"A request is being processed. Please try again shortly.");
      const pending="Request received. If confirmation is needed and this address is eligible, check your inbox. You are not signed up until you confirm.";
      const accepted="Your message was accepted for delivery. Thank you for getting in touch.";
      if(claim==="accepted")return reply(kind==="subscribe"?202:200,kind==="subscribe"?pending:accepted);
      try{
        if(kind==="subscribe")await subscribeProvider(c,address!,source,fetcher);
        else await contactProvider(c,contact!,digest(key),fetcher);
        await store.accept(key);
      }catch{
        await store.release(key).catch(()=>{});
        return reply(503,"This service is temporarily unavailable. Please try again later.");
      }
      return reply(kind==="subscribe"?202:200,kind==="subscribe"?pending:accepted);
    }catch{return reply(503,"This service is temporarily unavailable. Please try again later.");}
  };
}
