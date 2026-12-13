export interface AudienceConfig {
  siteUrl:string; stage:string; newsletterEnabled:boolean; contactEnabled:boolean;
  buttondownKey?:string; resendKey?:string; contactFrom?:string; contactDestination?:string;
  redisUrl?:string; redisToken?:string; rateSecret?:string; privacyVersion:string;
}
export function audienceConfig():AudienceConfig {
  return {siteUrl:process.env.SITE_URL??"https://omoshola.me",stage:process.env.VERCEL_ENV??"development",
    newsletterEnabled:process.env.NEWSLETTER_ENABLED==="true",contactEnabled:process.env.CONTACT_ENABLED==="true",
    buttondownKey:process.env.BUTTONDOWN_API_KEY,resendKey:process.env.RESEND_API_KEY,
    contactFrom:process.env.CONTACT_FROM,contactDestination:process.env.CONTACT_DESTINATION,
    redisUrl:process.env.UPSTASH_REDIS_REST_URL,redisToken:process.env.UPSTASH_REDIS_REST_TOKEN,
    rateSecret:process.env.RATE_LIMIT_SECRET,privacyVersion:"2026-12-13"};
}
export function integrationReady(c:AudienceConfig,kind:"subscribe"|"contact") {
  const common=c.stage==="production"&&!!c.redisUrl&&!!c.redisToken&&(c.rateSecret?.length??0)>=32;
  return common&&(kind==="subscribe"?c.newsletterEnabled&&!!c.buttondownKey:c.contactEnabled&&!!c.resendKey&&!!c.contactFrom&&!!c.contactDestination);
}
