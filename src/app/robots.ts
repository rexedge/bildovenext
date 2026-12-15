import { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Search and AI crawlers are explicitly welcome so the site can be cited in
// Google AI Overviews, ChatGPT, Perplexity, Claude and Gemini answers.
const AI_AND_SEARCH_BOTS = [
     "Googlebot",
     "Bingbot",
     "GPTBot",
     "OAI-SearchBot",
     "ChatGPT-User",
     "PerplexityBot",
     "ClaudeBot",
     "Claude-SearchBot",
     "Claude-User",
     "Google-Extended",
     "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
     const disallow = ["/api/", "/event/thank-you"];
     return {
          rules: [
               { userAgent: "*", allow: "/", disallow },
               ...AI_AND_SEARCH_BOTS.map((userAgent) => ({
                    userAgent,
                    allow: "/",
                    disallow,
               })),
          ],
          sitemap: [`${SITE.url}/sitemap.xml`, `${SITE.url}/video-sitemap.xml`],
          host: SITE.url,
     };
}
