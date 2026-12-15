import { VIDEOS, thumbnailUrl, videoUrl, youtubeEmbedUrl } from "@/data/videos";

const esc = (s: string) =>
     s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
     const items = VIDEOS.map(
          (v) => `  <url>
    <loc>${videoUrl(v)}</loc>
    <video:video>
      <video:thumbnail_loc>${thumbnailUrl(v)}</video:thumbnail_loc>
      <video:title>${esc(v.title)}</video:title>
      <video:description>${esc(v.description)}</video:description>
      <video:player_loc>${youtubeEmbedUrl(v)}</video:player_loc>
      <video:publication_date>${v.uploadDate}</video:publication_date>
    </video:video>
  </url>`,
     ).join("\n");

     const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${items}
</urlset>`;

     return new Response(xml, {
          headers: {
               "Content-Type": "application/xml; charset=utf-8",
               "Cache-Control": "public, s-maxage=3600",
          },
     });
}
