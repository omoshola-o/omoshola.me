import {Redis} from "@upstash/redis";
import type {AudienceConfig} from "./config.ts";
export interface AudienceStore {
  allow(key:string):Promise<boolean>;
  claim(key:string):Promise<"new"|"busy"|"accepted">;
  accept(key:string):Promise<void>;
  release(key:string):Promise<void>;
}
export function audienceStore(c:AudienceConfig):AudienceStore {
  const redis=new Redis({url:c.redisUrl!,token:c.redisToken!,retry:{retries:0}});
  return {
    async allow(key){return Number(await redis.eval(
      "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],600) end; return n",
      [key],[]))<=5;},
    async claim(key){
      const value=await redis.get<string>(key);
      if(value==="accepted")return "accepted";if(value)return "busy";
      return await redis.set(key,"busy",{nx:true,ex:60})?"new":"busy";
    },
    async accept(key){await redis.set(key,"accepted",{ex:86400});},
    async release(key){await redis.del(key);},
  };
}
