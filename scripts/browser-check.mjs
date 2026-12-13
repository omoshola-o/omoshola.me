
import {readFile,writeFile,rm,readdir} from "node:fs/promises";
import {execFile} from "node:child_process";
import {promisify} from "node:util";
const execute=promisify(execFile);
const mode=process.argv[2]??"layout";
let axe=process.env.AXE_SOURCE;
if(mode==="accessibility"&&!axe){
 const {stdout}=await execute("npm",["config","get","cache"]);
 const cache=stdout.trim()+"/_npx";
 for(const dir of await readdir(cache).catch(()=>[])){
  const candidate=cache+"/"+dir+"/node_modules/axe-core/axe.min.js";
  if(await readFile(candidate).catch(()=>null)){axe=candidate;break;}
 }
 if(!axe)throw Error("Install the isolated audit tool using npm exec --yes --package=@axe-core/cli@4.14.1 -- axe --version, then rerun, or set AXE_SOURCE.");
}
const bundle=mode==="accessibility"?await readFile(axe,"utf8"):"";
const out="output/playwright";
const script=mode==="layout"?
`async (page) => {
 const failures=[];const layouts=[];const errors=[];const csp=[];
 page.on("pageerror",e=>errors.push(e.message));
 page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});
 await page.addInitScript(()=>document.addEventListener("securitypolicyviolation",e=>{window.__csp??=[];window.__csp.push(e.violatedDirective+": "+e.blockedURI);}));
 const routes=["/","/links/","/posts/","/resources/","/field-notes/","/about/","/contact/","/privacy/","/newsletter/","/search/","/posts/2025/judging-at-hacknc-2025/","/posts/2025/the-night-i-told-my-friends-about-ifa-and-ai/","/posts/2025/ieee-encs-leadership-summit-duke/","/posts/2025/garp-charlotte-ai-risk-governance/"];
 for(const theme of ["dark","light"]){
  await page.goto("http://127.0.0.1:4321/");await page.evaluate(t=>localStorage.setItem("theme",t),theme);
 for(const width of [320,375,390,768,1024,1440]){
  await page.setViewportSize({width,height:900});
  for(const route of routes){
   await page.goto("http://127.0.0.1:4321"+route);
   const r=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,h1:document.querySelectorAll("h1").length,images:[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.src),csp:window.__csp??[]}));
   if(r.overflow||r.h1!==1||r.images.length)failures.push({width,route,...r});
   csp.push(...r.csp);layouts.push({theme,width,route,overflow:r.overflow});
  }
 }
 }
 await page.setViewportSize({width:390,height:844});await page.goto("http://127.0.0.1:4321/");
 const featured=await page.locator(".featured-item a").getAttribute("href");
 await page.locator("#menu-btn").click();
 if(await page.locator("#menu-btn").getAttribute("aria-expanded")!=="true")failures.push("Menu did not open");
 await page.keyboard.press("Escape");if(await page.locator("#menu-btn").getAttribute("aria-expanded")!=="false")failures.push("Escape did not close menu");
 await page.locator("#theme-btn").click();if(await page.locator("html").getAttribute("data-theme")!=="dark")failures.push("Theme did not change");
 await page.reload();if(await page.locator("html").getAttribute("data-theme")!=="dark")failures.push("Theme did not persist");
 await page.screenshot({path:"output/playwright/after-mobile-dark.png",fullPage:true});
 await page.setViewportSize({width:1440,height:1000});await page.screenshot({path:"output/playwright/after-desktop-dark.png",fullPage:true});
 await page.locator("#theme-btn").click();await page.screenshot({path:"output/playwright/after-desktop-light.png",fullPage:true});
 await page.setViewportSize({width:390,height:844});await page.screenshot({path:"output/playwright/after-mobile-light.png",fullPage:true});
 await page.goto("http://127.0.0.1:4321/links/");if(await page.locator(".featured-item a").getAttribute("href")!==featured)failures.push("Links featured content drift");
 await page.goto("http://127.0.0.1:4321/posts/");
 await page.locator("#collection-topic").selectOption("Hackathon");
 if(await page.locator("[data-item]:visible").count()!==1||!page.url().includes("topic=Hackathon"))failures.push("Topic filter or URL state");
 await page.reload();if(await page.locator("[data-item]:visible").count()!==1)failures.push("Shareable filter state");
 await page.locator("[data-reset]").click();if(await page.locator("[data-item]:visible").count()!==4)failures.push("Filter reset");
 await page.locator("#collection-query").fill("zzzz no matching content");
 await page.getByRole("button",{name:"Apply filters"}).click();
 if(await page.locator("[data-item]:visible").count()!==0||!await page.locator("[data-empty]").isVisible())failures.push("Filter empty state");
 await page.goBack();if(await page.locator("[data-item]:visible").count()!==4)failures.push("Back filter state");
 await page.goto("http://127.0.0.1:4321/resources/?q=nonexistent&sort=curated");
 if(!await page.locator("[data-empty]").isVisible())failures.push("Resource empty state");
 await page.screenshot({path:"output/playwright/resources-mobile.png",fullPage:true});
 await page.goto("http://127.0.0.1:4321/search/?q=HackNC");
 await page.waitForSelector(".pagefind-ui__result-link",{timeout:15000});
 const resultLinks=await page.locator(".pagefind-ui__result-link").evaluateAll(es=>es.map(e=>e.getAttribute("href")));
 if(!resultLinks.length||resultLinks.some(h=>!h.includes("/posts/2025/")))failures.push("Pagefind current-content results");
 await page.screenshot({path:"output/playwright/search-mobile.png",fullPage:true});
 const input=page.locator(".pagefind-ui__search-input");await input.fill("XAP");
 await page.waitForFunction(()=>document.querySelector(".pagefind-ui__message")?.textContent?.includes("No results"),{},{timeout:15000});
 await page.goto("http://127.0.0.1:4321/posts/2025/judging-at-hacknc-2025/");
 await page.screenshot({path:"output/playwright/article-mobile.png",fullPage:true});
 await page.locator("#copy-link-btn").click();
 await page.waitForFunction(()=>document.getElementById("copy-status")?.textContent,{},{timeout:5000});
 if(!await page.locator("#copy-status").textContent())failures.push("Copy status");
 await page.emulateMedia({reducedMotion:"reduce"});
 if(!await page.evaluate(()=>matchMedia("(prefers-reduced-motion: reduce)").matches))failures.push("Reduced motion");
 await page.goto("http://127.0.0.1:4321/");
 await page.keyboard.press("Tab");const focus=await page.evaluate(()=>document.activeElement?.id);
 if(focus!=="skip-to-content")failures.push("Keyboard skip link");
 await page.keyboard.press("Enter");if(new URL(page.url()).hash!=="#main-content")failures.push("Skip link destination");
 const nojs=await page.context().browser().newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
 const np=await nojs.newPage();await np.goto("http://127.0.0.1:4321/");
 if(await np.getByRole("link",{name:"Resources",exact:true}).count()!==1||!await np.getByRole("link",{name:"Resources",exact:true}).isVisible())failures.push("No-JS navigation");
 await nojs.close();
 return {mode:"layout",checks:layouts.length,failures,csp:[...new Set(csp)],errors:[...new Set(errors)],pagefindResults:resultLinks};
}`:
`async (page) => {
 const report=[];const failures=[];
 const routes=["/","/links/","/posts/","/resources/","/field-notes/","/about/","/contact/","/privacy/","/newsletter/","/search/","/posts/2025/judging-at-hacknc-2025/","/posts/2025/the-night-i-told-my-friends-about-ifa-and-ai/","/posts/2025/ieee-encs-leadership-summit-duke/","/posts/2025/garp-charlotte-ai-risk-governance/","/tags/","/tags/hackathon/"];
 for(const theme of ["light","dark"]){
  await page.goto("http://127.0.0.1:4321/");await page.evaluate(t=>localStorage.setItem("theme",t),theme);
  for(const route of routes){
   await page.setViewportSize({width:390,height:844});
   await page.goto("http://127.0.0.1:4321"+route);
   await page.waitForLoadState("networkidle");
   await page.evaluate(t=>{document.documentElement.dataset.theme=t;},theme);
   await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
   await page.evaluate(${JSON.stringify(bundle)});
   const r=await page.evaluate(async()=>{const r=await axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21aa","wcag22aa"]}});return {violations:r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),passes:r.passes.length,incomplete:r.incomplete.map(v=>v.id)};});
   report.push({theme,route,...r});if(r.violations.length)failures.push({theme,route,violations:r.violations});
  }
 }
 return {mode:"accessibility",audits:report.length,failures,report};
}`;
const path="/tmp/omoshola-browser-"+mode+".js";
await writeFile(path,script);
try {
 const {stdout,stderr}=await execute("bash",["/Users/omoshola/.codex/skills/playwright/scripts/playwright_cli.sh","run-code","--filename",path],{maxBuffer:10*1024*1024,timeout:240000});
 const start=stdout.indexOf("### Result\n");const end=stdout.indexOf("\n### Ran",start);
 if(start<0)throw Error(stdout.slice(0,2000)+stderr);
 const result=JSON.parse(stdout.slice(start+"### Result\n".length,end<0?undefined:end));
 await writeFile(out+"/"+mode+"-results.json",JSON.stringify(result,null,2)+"\n");
 console.log(JSON.stringify({mode,checks:result.checks??result.audits,failures:result.failures,csp:result.csp,errors:result.errors},null,2));
 if(result.failures.length||result.csp?.length||result.errors?.length)process.exitCode=1;
}finally{await rm(path,{force:true});}
