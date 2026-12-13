import { getCollection } from "astro:content";
import { getPublishedPosts } from "./posts";
export type HubItem = {
  id:string; href:string; title:string; summary:string; kind:string; date:Date;
  updated?:Date; tags:string[]; featured:boolean; discoveryPinned?:boolean; cover?:{path:string; alt:string};
};
export async function getPublishedResources() {
  if(!Object.keys(import.meta.glob("../content/resources/**/*.{md,mdx}")).length) return [];
  return (await getCollection("resources", ({data}) => !data.draft && data.published.getTime() <= Date.now()))
    .sort((a,b) => b.data.published.getTime()-a.data.published.getTime() || a.id.localeCompare(b.id));
}
export async function getHubItems(): Promise<HubItem[]> {
  const [posts,resources]=await Promise.all([getPublishedPosts(),getPublishedResources()]);
  return [
    ...posts.map(p=>({id:p.id,href:`/posts/${p.id}/`,title:p.data.title,summary:p.data.summary??p.data.description,
      kind:p.data.kind,date:p.data.pubDatetime,updated:p.data.modDatetime,tags:p.data.tags,featured:p.data.featured,discoveryPinned:p.data.discoveryPinned,cover:p.data.cover})),
    ...resources.map(p=>({id:`resources/${p.data.slug}`,href:`/resources/${p.data.slug}/`,title:p.data.title,summary:p.data.summary,
      kind:p.data.format,date:p.data.published,updated:p.data.updated,tags:p.data.tags,featured:p.data.featured,discoveryPinned:p.data.discoveryPinned,cover:p.data.cover})),
  ].sort((a,b)=>b.date.getTime()-a.date.getTime() || a.id.localeCompare(b.id));
}
export function pickFeatured(items:HubItem[]) {return items.find(p=>p.featured)??items[0];}
export function kindLabel(kind:string) {return kind==="field-note"?"Field note":kind.charAt(0).toUpperCase()+kind.slice(1);}
