/** Deterministic daily discovery, without visitor IDs, cookies or tracking. */
export interface DiscoveryItem {id:string;discoveryPinned?:boolean;}
export function discoveryDay(date=new Date(),timeZone="America/New_York"):number {
  const parts=new Intl.DateTimeFormat("en-US",{timeZone,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(date);
  const value=(type:string)=>Number(parts.find(p=>p.type===type)!.value);
  return Math.floor(Date.UTC(value("year"),value("month")-1,value("day"))/86400000);
}
export function selectDiscovery<T extends DiscoveryItem>(items:T[],date=new Date()):T|undefined {
  const ordered=[...items].sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
  return ordered.find(p=>p.discoveryPinned)??ordered[((discoveryDay(date)%ordered.length)+ordered.length)%ordered.length];
}
export function anotherDiscovery<T extends DiscoveryItem>(items:T[],currentId:string,seen:Set<string>,random=Math.random):T|undefined {
  let pool=items.filter(p=>p.id!==currentId&&!seen.has(p.id));
  if(!pool.length){seen.clear();seen.add(currentId);pool=items.filter(p=>p.id!==currentId);}
  return pool[Math.min(pool.length-1,Math.max(0,Math.floor(random()*pool.length)))];
}
