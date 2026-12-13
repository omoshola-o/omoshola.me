import test from "node:test";
import assert from "node:assert/strict";
import {createAudienceHandlers} from "../src/server/audience.ts";
import {integrationReady} from "../src/server/config.ts";
const config={siteUrl:"https://example.test",stage:"production",newsletterEnabled:true,contactEnabled:true,
 buttondownKey:"test-only",resendKey:"test-only",contactFrom:"Website <site@example.test>",contactDestination:"owner@example.test",
 redisUrl:"https://redis.example.test",redisToken:"test-only",rateSecret:"test-only-secret-at-least-32-characters",privacyVersion:"2026-12-13"};
const subscriber={email:" reader@example.test ",consent:true,privacyVersion:config.privacyVersion,source:"home"};
const contact={name:"A reader",email:"reader@example.test",topic:"A question",message:"This is a thoughtful test message.",link:"https://example.test/work"};
function memory(){const entries=new Map();let n=0;const keys=[];return {keys,entries,
 async allow(k){keys.push(k);return ++n<=5;},
 async claim(k){keys.push(k);if(entries.has(k))return entries.get(k);entries.set(k,"busy");return "new";},
 async accept(k){entries.set(k,"accepted");},async release(k){entries.delete(k);}
};}
function req(data,options={}){return new Request("https://example.test/api/subscribe",{method:"POST",headers:{"Content-Type":"application/json",Origin:"https://example.test",...options.headers},body:JSON.stringify(data)});}
function providerMock({existing=false,state="regular",fail=false}={}){const calls=[];const fetcher=async(url,init={})=>{
 calls.push({url,init});
 assert.match(url,/^https:\/\/api\.(buttondown|resend)\.com\//);
 if(fail)return new Response(null,{status:503});
 if(url.includes("buttondown")&&init.method!=="POST")return existing?Response.json({id:"test",type:state}):new Response(null,{status:404});
 if(url.includes("buttondown"))return Response.json({id:"test",type:"unactivated"},{status:201});
 return Response.json({id:"test-message"});
};return {calls,fetcher};}
test("unconfigured and preview environments fail closed without provider calls",async()=>{
 const p=providerMock();for(const c of [{...config,buttondownKey:undefined},{...config,stage:"preview"},{...config,rateSecret:"short"},{...config,newsletterEnabled:false}]){
 assert.equal(integrationReady(c,"subscribe"),false);
 const r=await createAudienceHandlers(c,{store:memory(),fetcher:p.fetcher})("subscribe",req(subscriber),"192.0.2.1");assert.equal(r.status,503);}
 assert.equal(p.calls.length,0);
});
test("valid subscription records explicit consent and asks for confirmation",async()=>{
 const p=providerMock();const store=memory();const r=await createAudienceHandlers(config,{store,fetcher:p.fetcher})("subscribe",req(subscriber),"192.0.2.1");
 assert.equal(r.status,202);assert.equal(r.headers.get("cache-control"),"no-store");
 const output=await r.text();assert.match(output,/until you confirm/);assert.ok(!output.includes("reader@"));
 const sent=JSON.parse(p.calls.find(c=>c.init.method==="POST").init.body);
 assert.equal(sent.email_address,"reader@example.test");assert.equal(sent.type,"unactivated");
 assert.equal(sent.metadata.privacy_version,config.privacyVersion);assert.equal(sent.metadata.source,"home");
 assert.ok(!JSON.stringify(p.calls).includes("192.0.2.1"));
 assert.ok(store.keys.every(k=>!k.includes("reader")&&!k.includes("192.0.2.1")));
});
test("duplicate retries do not send another confirmation",async()=>{
 const p=providerMock();const handle=createAudienceHandlers(config,{store:memory(),fetcher:p.fetcher});
 for(let i=0;i<2;i++)assert.equal((await handle("subscribe",req(subscriber),"192.0.2.1")).status,202);
 assert.equal(p.calls.filter(c=>c.init.method==="POST").length,1);
});
for(const state of ["regular","unactivated","unsubscribed","blocked","complained","undeliverable","removed"]){
 test("existing "+state+" record is not mutated or enumerated",async()=>{
 const p=providerMock({existing:true,state});const r=await createAudienceHandlers(config,{store:memory(),fetcher:p.fetcher})("subscribe",req(subscriber),"192.0.2.1");
 assert.equal(r.status,202);assert.ok(!p.calls.some(c=>c.init.method==="POST"||c.init.method==="PATCH"));
 const out=await r.text();assert.ok(!out.includes(state)&&!out.includes(subscriber.email.trim()));});
}
test("invalid email, consent, policy version and body fail before external calls",async()=>{
 const p=providerMock();const handle=createAudienceHandlers(config,{store:memory(),fetcher:p.fetcher});
 for(const data of [{...subscriber,email:"bad"},{...subscriber,email:"a@example.test\r\nBcc:x@example.test"},{...subscriber,consent:false},{...subscriber,privacyVersion:"old"},{...subscriber,email:"a".repeat(255)+"@example.test"},null,[]]){
 assert.equal((await handle("subscribe",req(data),"192.0.2.1")).status,400);}
 assert.equal(p.calls.length,0);
});
test("cross-origin and unsupported requests are rejected",async()=>{
 const p=providerMock();const handle=createAudienceHandlers(config,{store:memory(),fetcher:p.fetcher});
 assert.equal((await handle("subscribe",req(subscriber,{headers:{Origin:"https://evil.test"}}),"ip")).status,403);
 assert.equal((await handle("subscribe",req(subscriber,{headers:{"sec-fetch-site":"cross-site"}}),"ip")).status,403);
 assert.equal((await handle("subscribe",new Request("https://example.test",{method:"GET"}),"ip")).status,405);
 assert.equal((await handle("subscribe",new Request("https://example.test",{method:"POST",headers:{Origin:config.siteUrl,"Content-Type":"text/plain"},body:"x"}),"ip")).status,400);
 assert.equal(p.calls.length,0);
});
test("large/malformed bodies, honeypot, pending lock and failed Redis do not reach a provider",async()=>{
 const p=providerMock();const store=memory();const handle=createAudienceHandlers(config,{store,fetcher:p.fetcher});
 assert.equal((await handle("subscribe",req({...subscriber,extra:"a".repeat(13000)}),"ip")).status,400);
 assert.equal((await handle("subscribe",new Request(config.siteUrl,{method:"POST",headers:{Origin:config.siteUrl,"Content-Type":"application/json"},body:"{"}),"ip")).status,400);
 assert.equal((await handle("subscribe",req({...subscriber,website:"spam"}),"ip")).status,400);
 const busy={...memory(),async claim(){return "busy";}};
 assert.equal((await createAudienceHandlers(config,{store:busy,fetcher:p.fetcher})("subscribe",req(subscriber),"ip")).status,503);
 const broken={...memory(),async allow(){throw Error("Redis down");}};
 assert.equal((await createAudienceHandlers(config,{store:broken,fetcher:p.fetcher})("subscribe",req(subscriber),"ip")).status,503);
 assert.equal(p.calls.length,0);
});
test("sixth request is rate limited",async()=>{
 const p=providerMock();const handle=createAudienceHandlers(config,{store:memory(),fetcher:p.fetcher});
 for(let i=0;i<5;i++)assert.equal((await handle("subscribe",req(subscriber),"ip")).status,202);
 const r=await handle("subscribe",req(subscriber),"ip");assert.equal(r.status,429);assert.equal(r.headers.get("retry-after"),"600");
});
test("provider failure remains unavailable and can be retried",async()=>{
 const p=providerMock({fail:true});const store=memory();const handle=createAudienceHandlers(config,{store,fetcher:p.fetcher});
 const r=await handle("subscribe",req(subscriber),"ip");assert.equal(r.status,503);assert.equal(store.entries.size,0);
});
test("source is allowlisted, arbitrary UTM/email-like values are discarded",async()=>{
 const p=providerMock();await createAudienceHandlers(config,{store:memory(),fetcher:p.fetcher})("subscribe",req({...subscriber,source:"reader@example.test",utm_campaign:"private@example.test"}),"ip");
 const data=JSON.parse(p.calls.find(c=>c.init.method==="POST").init.body);assert.equal(data.metadata.source,"newsletter");assert.ok(!("utm_campaign"in data));
});
test("URL-encoded progressive form submissions work",async()=>{
 const p=providerMock();const request=new Request(config.siteUrl,{method:"POST",headers:{Origin:config.siteUrl,"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams({...subscriber,consent:"yes"})});
 assert.equal((await createAudienceHandlers(config,{store:memory(),fetcher:p.fetcher})("subscribe",request,"ip")).status,202);
});
test("contact delivery uses fixed recipient, plain text, reply-to and idempotency",async()=>{
 const p=providerMock();const handle=createAudienceHandlers(config,{store:memory(),fetcher:p.fetcher});
 for(let i=0;i<2;i++)assert.equal((await handle("contact",req({...contact,message:"<script>alert(1)</script> a test message"}),"ip")).status,200);
 assert.equal(p.calls.length,1);const sent=JSON.parse(p.calls[0].init.body);
 assert.deepEqual(sent.to,[config.contactDestination]);assert.equal(sent.reply_to,contact.email);assert.ok(!("html"in sent));
 assert.match(p.calls[0].init.headers["Idempotency-Key"],/^[a-f0-9]{64}$/);
});
test("contact rejects unsafe link, header injection and invalid lengths",async()=>{
 const p=providerMock();const handle=createAudienceHandlers(config,{store:memory(),fetcher:p.fetcher});
 for(const bad of [{...contact,link:"javascript:alert(1)"},{...contact,topic:"topic\r\nBcc: victim@example.test"},{...contact,message:"short"},{...contact,name:""},{...contact,email:"invalid"}])
 assert.equal((await handle("contact",req(bad),"ip")).status,400);
 assert.equal(p.calls.length,0);
});
test("contact provider failure and missing config do not report success",async()=>{
 const p=providerMock({fail:true});
 assert.equal((await createAudienceHandlers(config,{store:memory(),fetcher:p.fetcher})("contact",req(contact),"ip")).status,503);
 assert.equal((await createAudienceHandlers({...config,resendKey:undefined},{store:memory(),fetcher:p.fetcher})("contact",req(contact),"ip")).status,503);
});
