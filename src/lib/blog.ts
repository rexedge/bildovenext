import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type BlogFaq = { q: string; a: string };

export type PostMeta = {
     slug: string;
     title: string;
     description: string;
     /** ISO date, e.g. 2026-12-15 */
     date: string;
     /** ISO date of the last material update (shown + used in schema) */
     updated?: string;
     author: string;
     /** Path in /public, e.g. /financial-advice.jpg */
     cover: string;
     coverAlt: string;
     tags: string[];
     /** Optional YouTube video id shown at the top and added to schema */
     video?: string;
     /** Optional slug of a /services/[slug] page to promote */
     service?: string;
     faqs?: BlogFaq[];
     draft?: boolean;
     readingMinutes: number;
};

export type Post = PostMeta & { content: string };

function read(file: string): Post {
     const slug = file.replace(/\.mdx?$/, "");
     const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
     const { data, content } = matter(raw);
     const words = content.trim().split(/\s+/).length;
     return {
          slug,
          title: String(data.title),
          description: String(data.description),
          date: new Date(data.date).toISOString().slice(0, 10),
          updated: data.updated
               ? new Date(data.updated).toISOString().slice(0, 10)
               : undefined,
          author: data.author ?? "Foluke Oladipo",
          cover: String(data.cover),
          coverAlt: String(data.coverAlt ?? data.title),
          tags: (data.tags as string[]) ?? [],
          video: data.video,
          service: data.service,
          faqs: data.faqs,
          draft: Boolean(data.draft),
          readingMinutes: Math.max(1, Math.round(words / 220)),
          content,
     };
}

export function getAllPosts(): Post[] {
     if (!fs.existsSync(BLOG_DIR)) return [];
     return fs
          .readdirSync(BLOG_DIR)
          .filter((f) => /\.mdx?$/.test(f))
          .map(read)
          .filter((p) => !p.draft)
          .sort((a, b) => b.date.localeCompare(a.date));
}

export const getPost = (slug: string) =>
     getAllPosts().find((p) => p.slug === slug);

export function getRelated(post: Post, limit = 2): Post[] {
     return getAllPosts()
          .filter((p) => p.slug !== post.slug)
          .map((p) => ({
               p,
               score: p.tags.filter((t) => post.tags.includes(t)).length,
          }))
          .sort((a, b) => b.score - a.score)
          .slice(0, limit)
          .map((x) => x.p);
}

export const formatDate = (iso: string) =>
     new Date(iso).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
          timeZone: "UTC",
     });
