import {writeFile,rm} from "node:fs/promises";
import {execFile} from "node:child_process";
import {promisify} from "node:util";
const run=promisify(execFile);
const code=`async (page) => {
 const context=await page.context().browser().newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,
 userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Instagram"});
 const p=await context.newPage();const client=await context.newCDPSession(p);
 await client.send("Network.enable");
 await client.send("Network.emulateNetworkConditions",{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:100000});
 await client.send("Emulation.setCPUThrottlingRate",{rate:4});
 await p.addInitScript(()=>{
  window.__metrics={lcp:0,cls:0};
  new PerformanceObserver(list=>{for(const e of list.getEntries())window.__metrics.lcp=e.startTime;}).observe({type:"largest-contentful-paint",buffered:true});
  new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.__metrics.cls+=e.value;}).observe({type:"layout-shift",buffered:true});
 });
 const outbound=[];p.on("request",r=>{if(!r.url().startsWith("http://127.0.0.1:4321"))outbound.push(r.url());});
 await p.goto("http://127.0.0.1:4321/");await p.waitForLoadState("networkidle");await p.waitForTimeout(500);
 const metrics=await p.evaluate(()=>({...window.__metrics,domContentLoaded:performance.getEntriesByType("navigation")[0].domContentLoadedEventEnd,
  bytes:performance.getEntriesByType("resource").reduce((n,r)=>n+r.transferSize,0),
  overflow:document.documentElement.scrollWidth>innerWidth,font:getComputedStyle(document.body).fontFamily}));
 await p.screenshot({path:"output/playwright/in-app-mobile-simulation.png"});
 await p.locator("#menu-btn").click();await p.getByRole("link",{name:"Resources",exact:true}).click();
 await p.waitForURL("**/resources/");
 const resourceAccessible=await p.getByText("No downloadable resources published yet.",{exact:false}).isVisible();
 await context.close();
 return {simulation:"Chromium mobile/Instagram user agent; 150ms latency, 1.6Mbps down, 4x CPU slowdown; cold local uncompressed artifact",
 metrics,outbound,resourceAccessible,fieldDataAvailable:false};
}`;
const tmp="/tmp/omoshola-performance-check.js";await writeFile(tmp,code);
try{
 const {stdout}=await run("bash",["/Users/omoshola/.codex/skills/playwright/scripts/playwright_cli.sh","run-code","--filename",tmp],{maxBuffer:2*1024*1024,timeout:120000});
 const raw=stdout.split("### Result\n")[1]?.split("\n### Ran")[0];if(!raw)throw Error(stdout.slice(0,2000));
 const result=JSON.parse(raw);await writeFile("output/playwright/performance-results.json",JSON.stringify(result,null,2)+"\n");
 console.log(JSON.stringify(result,null,2));if(result.metrics.overflow||!result.resourceAccessible||result.outbound.length)process.exitCode=1;
}finally{await rm(tmp,{force:true});}
