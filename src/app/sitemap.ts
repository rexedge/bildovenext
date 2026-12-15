import { MetadataRoute } from "next";
import { SERVICE_PAGES } from "@/data/service-pages";
import { getAllPosts } from "@/lib/blog";
import { VIDEOS } from "@/data/videos";
import { SITE } from "@/lib/site";
import { TESTIMONIES } from "@/utils/const";

type Entry = {
     path: string;
     priority: number;
     changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
     lastModified?: string;
};

// Real dates beat `new Date()` on every build: update when a page materially changes.
const PAGES: Entry[] = [
     { path: "", priority: 1, changeFrequency: "weekly" },
     { path: "/about", priority: 0.8, changeFrequency: "monthly" },
     { path: "/services", priority: 0.9, changeFrequency: "monthly" },
     { path: "/products", priority: 0.9, changeFrequency: "monthly" },
     { path: "/videos", priority: 0.8, changeFrequency: "weekly" },
     { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
     { path: "/profile", priority: 0.7, changeFrequency: "monthly" },
     { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
     {
          path: "/event/how-to-be-debt-free",
          priority: 0.6,
          changeFrequency: "monthly",
     },
     { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
     // Only listed once real testimonials exist (the page 404s until then)
     ...(TESTIMONIES.length
          ? [{ path: "/testimonials", priority: 0.6, changeFrequency: "monthly" as const }]
          : []),
];

export default function sitemap(): MetadataRoute.Sitemap {
     return [
          ...PAGES.map((p) => ({
               url: `${SITE.url}${p.path}`,
               lastModified: p.lastModified,
               changeFrequency: p.changeFrequency,
               priority: p.priority,
          })),
          ...SERVICE_PAGES.map((s) => ({
               url: `${SITE.url}/services/${s.slug}`,
               changeFrequency: "monthly" as const,
               priority: 0.9,
          })),
          ...getAllPosts().map((p) => ({
               url: `${SITE.url}/blog/${p.slug}`,
               lastModified: p.updated ?? p.date,
               changeFrequency: "monthly" as const,
               priority: 0.7,
          })),
          ...VIDEOS.map((v) => ({
               url: `${SITE.url}/videos/${v.slug}`,
               lastModified: v.uploadDate,
               changeFrequency: "monthly" as const,
               priority: 0.7,
          })),
     ];
}
