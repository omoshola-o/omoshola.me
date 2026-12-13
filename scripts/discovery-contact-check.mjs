
import {writeFile,rm} from "node:fs/promises";import {execFile} from "node:child_process";import {promisify} from "node:util";
const run=promisify(execFile);
const code=`async(page)=>{
 const failures=[];const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.setViewportSize({width:390,height:844});await page.goto("http://127.0.0.1:4321/");
 await page.waitForSelector("[data-discovery][data-ready=true]");
 const initial=await page.locator("[data-discovery]").getAttribute("data-current");const seen=[initial];
 for(let i=0;i<3;i++){
  await page.getByRole("button",{name:"Show another"}).click();
  const id=await page.locator("[data-discovery]").getAttribute("data-current");if(seen.includes(id))failures.push("Repeated discovery before exhaustion");seen.push(id);
  const latest=await page.locator("[data-latest-id]:visible").evaluateAll(es=>es.map(e=>e.dataset.latestId));
  if(latest.length>3||latest.includes(id))failures.push("Featured story duplicated in latest");
  if(!await page.locator("[data-discovery-status]").textContent())failures.push("Missing discovery announcement");
  if(await page.getByRole("button",{name:"Show another"}).evaluate(el=>el!==document.activeElement))failures.push("Discovery lost keyboard focus");
 }
 await page.reload();if(await page.locator("[data-discovery]").getAttribute("data-current")!==initial)failures.push("Daily selection changed on reload");
 await page.goto("http://127.0.0.1:4321/links/");if(await page.locator("[data-discovery]").getAttribute("data-current")!==initial)failures.push("Home and links differ");
 const outbound=[];page.on("request",r=>{if(!r.url().startsWith("http://127.0.0.1:4321"))outbound.push(r.url());});
 await page.goto("http://127.0.0.1:4321/contact/");
 if(await page.locator("[data-booking-link]").getAttribute("href")!=="https://cal.com/omoshola-owolabi-ccqro7/intro")failures.push("Verified booking link is missing or wrong");
 if(await page.locator("form").count())failures.push("Unconfigured contact form was shown");
 if(await page.locator('a[href^="mailto:"]').count())failures.push("Email-app launch links remain");
 const address=page.locator("[data-contact-email]");
 if((await address.textContent()).trim()!=="owolabi.omoshola@outlook.com")failures.push("Plain email address is missing or wrong");
 await page.getByRole("button",{name:"Copy email",exact:true}).click();
 await page.waitForFunction(()=>document.querySelector("[data-email-status]")?.textContent?.includes("copied"));
 await page.evaluate(()=>Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async()=>{throw Error("Clipboard unavailable in this test");}}}));
 await page.getByRole("button",{name:"Copy email",exact:true}).click();
 if(await page.evaluate(()=>window.getSelection()?.toString())!=="owolabi.omoshola@outlook.com")failures.push("Address was not selected when clipboard access failed");
 await page.getByRole("link",{name:"No suitable time? Email me",exact:true}).click();
 if(new URL(page.url()).hash!=="#email")failures.push("Alternate call time does not lead to the email address");
 await page.goto("http://127.0.0.1:4321/contact/");
 for(const theme of ["light","dark"]){
   await page.evaluate(t=>{document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;},theme);
   await page.screenshot({path:"output/playwright/contact-mobile-"+theme+".png",fullPage:true});
 }
 await page.setViewportSize({width:1440,height:1000});await page.screenshot({path:"output/playwright/contact-desktop-dark.png",fullPage:true});
 const nojs=await page.context().browser().newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
 const np=await nojs.newPage();await np.goto("http://127.0.0.1:4321/contact/");
 if(!await np.locator("[data-contact-email]").isVisible()||await np.locator('a[href^="mailto:"]').count())failures.push("No-JavaScript plain email fallback is missing");
 await nojs.close();
 return {failures,errors,outbound,discoveriesSeen:seen,bookingLinkVerified:true,providerDeliveryTestedByThisScript:false};
}`;
const file="/tmp/omoshola-discovery-contact-check.js";await writeFile(file,code);
try{
 const {stdout}=await run("bash",["/Users/omoshola/.codex/skills/playwright/scripts/playwright_cli.sh","run-code","--filename",file],{maxBuffer:2000000,timeout:120000});
 const raw=stdout.split("### Result\n")[1]?.split("\n### Ran")[0];if(!raw)throw Error(stdout.slice(0,2000));
 const r=JSON.parse(raw);await writeFile("output/playwright/discovery-contact-results.json",JSON.stringify(r,null,2)+"\n");console.log(JSON.stringify(r,null,2));if(r.failures.length||r.errors.length||r.outbound.length)process.exitCode=1;
}finally{await rm(file,{force:true});}
