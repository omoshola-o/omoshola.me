import type {APIRoute} from "astro";
import {createAudienceHandlers} from "../../server/audience";
import {audienceConfig} from "../../server/config";
export const prerender=false;
export const POST:APIRoute=({request,clientAddress})=>createAudienceHandlers(audienceConfig())("subscribe",request,clientAddress);
export const ALL:APIRoute=()=>new Response(null,{status:405,headers:{Allow:"POST","Cache-Control":"no-store"}});
