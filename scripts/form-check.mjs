
import {readFile,writeFile,rm} from "node:fs/promises";
import {execFile} from "node:child_process";
import {promisify} from "node:util";
const run=promisify(execFile);
const axe=await readFile(process.env.AXE_SOURCE,"utf8");
const code=`async (page) => {
 const failures=[];const audits=[];const outbound=[];
 page.on("request",r=>{if(!r.url().startsWith("http://127.0.0.1:4321"))outbound.push(r.url());});
 await page.setViewportSize({width:390,height:844});
 for(const route of ["/newsletter/","/collaborate/"]){
   await page.goto("http://127.0.0.1:4321"+route);
   await page.evaluate(${JSON.stringify(axe)});
   for(const theme of ["light","dark"]){
     await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
     const audit=await page.evaluate(async()=>{const r=await axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21aa","wcag22aa"]}});return {violations:r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),incomplete:r.incomplete.map(v=>v.id)};});
     audits.push({route,theme,...audit});if(audit.violations.length)failures.push({route,theme,audit});
   }
   await page.evaluate(()=>document.documentElement.dataset.theme="light");
   if(route==="/newsletter/"){
     await page.locator("#newsletter-email").fill("reader@example.test");
     await page.getByRole("button",{name:"Keep me in the loop"}).click();
     if(await page.locator('[data-form-status]').textContent())failures.push("Consent was bypassed");
     await page.locator('input[name="consent"]').check();
   }else{
     await page.locator("#contact-name").fill("Test reader");
     await page.locator("#contact-email").fill("reader@example.test");
     await page.locator("#contact-topic").selectOption("A question");
     await page.locator("#contact-message").fill("An isolated form test that must not deliver any email.");
     await page.locator("#contact-link").fill("https://example.test/");
   }
   const responsePromise=page.waitForResponse(r=>r.url().includes("/api/"));
   await page.locator('button[type="submit"]').click();
   const response=await responsePromise;if(response.status()!==503)failures.push("Preview collection did not fail closed");
   await page.waitForFunction(()=>document.querySelector("[data-form-status]")?.textContent);
   const status=await page.locator('[data-form-status]').textContent();
   if(!status.includes("unavailable"))failures.push("False success or missing error: "+status);
   if(!await page.locator('button[type="submit"]').isEnabled())failures.push("Submit stayed disabled after error");
   await page.screenshot({path:"output/playwright/configured-"+(route.includes("newsletter")?"newsletter":"contact")+"-failure.png",fullPage:true});
 }
 return {audits,failures,outbound,previewDeliveryDisabled:true};
}`;
const tmp="/tmp/omoshola-form-check.js";await writeFile(tmp,code);
try{const {stdout}=await run("bash",["/Users/omoshola/.codex/skills/playwright/scripts/playwright_cli.sh","run-code","--filename",tmp],{maxBuffer:10*1024*1024,timeout:120000});
 const raw=stdout.split("### Result\n")[1]?.split("\n### Ran")[0];if(!raw)throw Error(stdout.slice(0,2000));
 const result=JSON.parse(raw);await writeFile("output/playwright/form-results.json",JSON.stringify(result,null,2)+"\n");
 console.log(JSON.stringify(result,null,2));if(result.failures.length||result.outbound.length)process.exitCode=1;
}finally{await rm(tmp,{force:true});}
