import test from "node:test";
import assert from "node:assert/strict";
import {selectDiscovery,anotherDiscovery,discoveryDay} from "../src/utils/discovery.ts";
import {bookingConfig,VERIFIED_BOOKING_URL} from "../src/utils/booking.ts";
const items=[{id:"2025/c"},{id:"2025/a"},{id:"2025/b"},{id:"2025/d"}];
test("daily discovery is stable within the Eastern day and independent of input order",()=>{
 const morning=new Date("2026-12-13T05:01:00Z"),evening=new Date("2026-12-14T04:59:00Z");
 assert.equal(selectDiscovery(items,morning).id,selectDiscovery([...items].reverse(),evening).id);
 assert.equal(discoveryDay(morning),discoveryDay(evening));
 assert.notEqual(selectDiscovery(items,morning).id,selectDiscovery(items,new Date("2026-12-14T05:00:00Z")).id);
});
test("rotation reaches every published item and supports explicit editorial pinning",()=>{
 const selected=new Set();
 for(let day=13;day<17;day++)selected.add(selectDiscovery(items,new Date("2026-12-"+day+"T12:00:00Z")).id);
 assert.equal(selected.size,4);
 const pinned=items.map(p=>({...p,discoveryPinned:p.id==="2025/c"}));
 assert.equal(selectDiscovery(pinned,new Date("2026-12-14")).id,"2025/c");
 assert.equal(selectDiscovery([]),undefined);
});
test("show another avoids current/recent items until the list is exhausted",()=>{
 const seen=new Set(["2025/a"]);let current="2025/a";
 for(let i=0;i<3;i++){const next=anotherDiscovery(items,current,seen,()=>0);assert.ok(next);assert.ok(!seen.has(next.id));seen.add(next.id);current=next.id;}
 assert.equal(seen.size,4);assert.notEqual(anotherDiscovery(items,current,seen,()=>0).id,current);
 assert.equal(anotherDiscovery([{id:"one"}],"one",new Set()),undefined);
});
test("booking never shows invented or unsafe configuration",()=>{
 assert.deepEqual(bookingConfig({}),{enabled:true,url:VERIFIED_BOOKING_URL});
 assert.deepEqual(bookingConfig({BOOKING_ENABLED:"false"}),{enabled:false});
 assert.deepEqual(bookingConfig({BOOKING_ENABLED:"true",BOOKING_URL:""}),{enabled:false});
 for(const url of ["javascript:alert(1)","http://cal.com/test-only/intro","https://cal.com.evil.test/test/intro","https://test@cal.com/test/intro","https://app.cal.com/settings/profile","https://cal.com/login","https://cal.com/test/intro?apiKey=secret","https://cal.com/test/intro#private","https://cal.com/test/intro/extra","https://cal.com/test/%2e%2e"])
  assert.equal(bookingConfig({BOOKING_ENABLED:"true",BOOKING_URL:url}).enabled,false,url);
 assert.deepEqual(bookingConfig({BOOKING_ENABLED:"true",BOOKING_URL:"https://cal.com/test-only/intro/"}),{enabled:true,url:"https://cal.com/test-only/intro"});
});
