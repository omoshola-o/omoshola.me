import type {AudienceConfig} from "./config.ts";
export type Fetcher=typeof fetch;
export async function subscribeProvider(c:AudienceConfig,email:string,source:string,fetcher:Fetcher) {
  const headers={Authorization:"Token "+c.buttondownKey,"Content-Type":"application/json"};
  const endpoint="https://api.buttondown.com/v1/subscribers";
  // Read privately before creating. Never overwrite existing consent or suppressed states.
  const existing=await fetcher(endpoint+"/"+encodeURIComponent(email),{headers,signal:AbortSignal.timeout(8000)});
  if(existing.status===200) return true;
  if(existing.status!==404) throw Error("Provider unavailable");
  const response=await fetcher(endpoint,{method:"POST",headers,signal:AbortSignal.timeout(8000),body:JSON.stringify({
    email_address:email,type:"unactivated",metadata:{consent_at:new Date().toISOString(),privacy_version:c.privacyVersion,
      consent:"Worth Sharing newsletter only",source},
  })});
  if(response.ok) {
    const data=await response.json();
    if(!data.id||data.type!=="unactivated") throw Error("Unexpected provider state");
    return true;
  }
  // A concurrent create may have won. Verify existence without exposing it.
  if(response.status===400||response.status===409){
    const check=await fetcher(endpoint+"/"+encodeURIComponent(email),{headers,signal:AbortSignal.timeout(8000)});
    if(check.status===200) return true;
  }
  throw Error("Provider unavailable");
}
export async function contactProvider(c:AudienceConfig,data:{name:string;email:string;topic:string;message:string;link:string},key:string,fetcher:Fetcher){
  const response=await fetcher("https://api.resend.com/emails",{method:"POST",signal:AbortSignal.timeout(8000),
    headers:{Authorization:"Bearer "+c.resendKey,"Content-Type":"application/json","Idempotency-Key":key},
    body:JSON.stringify({from:c.contactFrom,to:[c.contactDestination],reply_to:data.email,
      subject:"Website collaboration: "+data.topic,
      text:["Name: "+data.name,"Email: "+data.email,"Topic: "+data.topic,"Link: "+data.link,"",data.message].join("\n")})});
  if(!response.ok||!(await response.json()).id) throw Error("Provider unavailable");
}
