export const BOOKING_PREFERENCES = {durationMinutes:20,timeZone:"America/New_York",days:[2,4],start:"18:00",end:"20:00",requiresConfirmation:true,scheduleLabel:"Tuesdays and Thursdays, 6–8 pm Eastern"} as const;
export interface BookingConfig {enabled:boolean;url?:string;}
// Public owner-controlled event, saved and checked in Cal.com on 13 December 2026.
export const VERIFIED_BOOKING_URL="https://cal.com/omoshola-owolabi-ccqro7/intro";
export function bookingConfig(env:Record<string,string|undefined>=process.env):BookingConfig {
  if((env.BOOKING_ENABLED??"true")!=="true")return {enabled:false};
  try{
    const url=new URL(env.BOOKING_URL??VERIFIED_BOOKING_URL);
    const segments=url.pathname.split("/").filter(Boolean);
    const reserved=new Set(["apps","settings","signup","login","pricing","help","docs","team","teams","bookings","event-types"]);
    if(url.protocol!=="https:"||url.hostname!=="cal.com"||url.port||url.username||url.password||url.search||url.hash||
      segments.length!==2||segments.some(s=>!/^[a-zA-Z0-9_-]+$/.test(s))||reserved.has(segments[0]))return {enabled:false};
    return {enabled:true,url:"https://cal.com/"+segments.join("/")};
  }catch{return {enabled:false};}
}
