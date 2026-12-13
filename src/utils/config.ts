export const SITE = {
  title: "Omoshola", website: "https://omoshola.me",
  description: "Curious about how things work, why they matter, and what we can build from them. Experiences, writing and useful discoveries from Omoshola.",
  author: "Omoshola Owolabi", handle: "@HowolarbyM", url: "https://omoshola.me",
  ogImage: "/images/omoshola-portrait-2026-800.webp",
  email: "owolabi.omoshola@outlook.com", privacyVersion: "2026-12-13", scheduledPostMargin: 0,
};
// Owner profiles. TikTok was supplied by the owner during release review.
export const SOCIALS = [
  { name: "Instagram", href: "https://www.instagram.com/omoshola__/", label: "Omoshola on Instagram", active: true },
  { name: "TikTok", href: "https://www.tiktok.com/@morshola.me", label: "Omoshola on TikTok", active: true },
  { name: "GitHub", href: "https://github.com/omoshola-o", label: "Omoshola on GitHub", active: true },
  { name: "X", href: "https://x.com/HowolarbyM", label: "Omoshola on X", active: true },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/omosholaowolabi/", label: "Omoshola on LinkedIn", active: true },
] as const;
export const NAV_ITEMS = [
  { label: "Resources", href: "/resources/" }, { label: "Writing", href: "/posts/" }, { label: "Contact me", href: "/contact/" },
] as const;
export const EXPLORE = [
  { title: "Resource Library", href: "/resources/", description: "Downloadable work, with sources and context." },
  { title: "Field Notes", href: "/field-notes/", description: "People, places and ideas encountered firsthand." },
  { title: "Writing", href: "/posts/", description: "Stories, observations and connections." },
  { title: "Contact me", href: "/contact/", description: "An idea, an opportunity, or a reason to talk." },
] as const;
