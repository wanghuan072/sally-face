import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { episodes, getChapterSlug } from "@/lib/data/episodes";
import { characters } from "@/lib/data/characters";
import { guides } from "@/lib/data/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = siteConfig.contentUpdated;
  const fixedPaths = [
    { path: "", lastModified: siteConfig.newsUpdated, priority: 1 },
    { path: "/codes", lastModified: updated, priority: 0.9 },
    { path: "/puzzles", lastModified: updated, priority: 0.9 },
    { path: "/ending-explained", lastModified: updated, priority: 0.85 },
    { path: "/chapters", lastModified: updated, priority: 0.9 },
    { path: "/guides", lastModified: updated, priority: 0.9 },
    { path: "/characters", lastModified: updated, priority: 0.9 },
    { path: "/achievements", lastModified: updated, priority: 0.9 },
    { path: "/download", lastModified: updated, priority: 0.9 },
    { path: "/download/android", lastModified: updated, priority: 0.75 },
    { path: "/sally-face-2", lastModified: siteConfig.newsUpdated, priority: 0.8 },
    { path: "/updates", lastModified: siteConfig.newsUpdated, priority: 0.8 },
    { path: "/legal/privacy-policy", lastModified: siteConfig.legalUpdated, priority: 0.3 },
    { path: "/legal/terms-of-service", lastModified: siteConfig.legalUpdated, priority: 0.3 },
    { path: "/legal/copyright", lastModified: siteConfig.legalUpdated, priority: 0.3 },
    { path: "/legal/about-us", lastModified: siteConfig.legalUpdated, priority: 0.3 },
    { path: "/legal/contact-us", lastModified: siteConfig.legalUpdated, priority: 0.3 },
  ];
  const dynamicPaths = [
    ...episodes.map((episode) => ({ path: `/chapters/${getChapterSlug(episode)}`, lastModified: updated, priority: 0.75 })),
    ...characters.map((character) => ({ path: `/characters/${character.slug}`, lastModified: updated, priority: 0.7 })),
    ...guides.map((guide) => ({ path: `/guides/${guide.slug}`, lastModified: updated, priority: 0.75 })),
  ];
  return [...fixedPaths, ...dynamicPaths].map(({ path, lastModified, priority }) => ({
    url: new URL(path || "/", siteConfig.url).toString(),
    lastModified,
    changeFrequency: path === "" || path === "/updates" ? "weekly" : "monthly",
    priority,
  }));
}
