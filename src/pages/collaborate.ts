import type {APIRoute} from "astro";
export const prerender=false;
export const GET:APIRoute=()=>new Response(null,{status:308,headers:{Location:"/contact/","Cache-Control":"public, max-age=86400"}});
export const HEAD=GET;
