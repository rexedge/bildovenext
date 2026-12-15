import { mdxComponents } from "@/components/blog/mdx-components";
import VideoPlayer from "@/components/videos/video-player";
import JsonLd from "@/components/seo/json-ld";
import { VIDEOS, thumbnailUrl, videoSchema } from "@/data/videos";
import { getServicePage } from "@/data/service-pages";
import {
     formatDate,
     getAllPosts,
     getPost,
     getRelated,
} from "@/lib/blog";
import {
     ORG_ID,
     PERSON_ID,
     breadcrumbSchema,
     buildMetadata,
     faqSchema,
} from "@/lib/seo";
import { DISCLAIMER, PEOPLE, SITE } from "@/lib/site";
import { CalendarCheck } from "lucide-react";
import { compileMDX } from "next-mdx-remote/rsc";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import remarkGfm from "remark-gfm";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
     return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
     const { slug } = await params;
     const p = getPost(slug);
     if (!p) return {};
     const meta = buildMetadata({
          title: p.title,
          description: p.description,
          path: `/blog/${p.slug}`,
          image: p.cover,
          type: "article",
     });
     return {
          ...meta,
          openGraph: {
               ...meta.openGraph,
               type: "article",
               publishedTime: p.date,
               modifiedTime: p.updated ?? p.date,
               authors: [p.author],
               tags: p.tags,
          },
     };
}

export default async function BlogPostPage({ params }: Props) {
     const { slug } = await params;
     const post = getPost(slug);
     if (!post) notFound();

     const { content } = await compileMDX({
          source: post.content,
          components: mdxComponents,
          options: { mdxOptions: { remarkPlugins: [remarkGfm] } },
     });

     const url = `${SITE.url}/blog/${post.slug}`;
     const video = post.video ? VIDEOS.find((v) => v.id === post.video) : undefined;
     const service = post.service ? getServicePage(post.service) : undefined;
     const related = getRelated(post);

     const schema: object[] = [
          {
               "@context": "https://schema.org",
               "@type": "BlogPosting",
               headline: post.title,
               description: post.description,
               image: [`${SITE.url}${post.cover}`],
               datePublished: post.date,
               dateModified: post.updated ?? post.date,
               author: { "@id": PERSON_ID, "@type": "Person", name: PEOPLE.foluke.name, url: PEOPLE.foluke.url },
               publisher: { "@id": ORG_ID },
               mainEntityOfPage: url,
               keywords: post.tags.join(", "),
               inLanguage: "en-US",
          },
          breadcrumbSchema([
               { name: "Home", path: "/" },
               { name: "Blog", path: "/blog" },
               { name: post.title, path: `/blog/${post.slug}` },
          ]),
     ];
     if (post.faqs?.length) schema.push(faqSchema(post.faqs));
     if (video) schema.push(videoSchema(video));

     return (
          <main className="flex min-h-screen flex-col">
               <JsonLd data={schema} />

               <article className="container mx-auto max-w-3xl px-6 pb-24 pt-12 md:pt-20">
                    <nav
                         aria-label="Breadcrumb"
                         className="mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground"
                    >
                         <Link href="/blog" className="hover:text-primary">
                              ← All articles
                         </Link>
                    </nav>

                    <h1 className="text-balance font-display text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
                         {post.title}
                    </h1>
                    <p className="mt-4 text-sm text-muted-foreground">
                         By{" "}
                         <Link
                              href="/profile"
                              className="text-foreground underline underline-offset-4"
                         >
                              {post.author}
                         </Link>
                         , {PEOPLE.foluke.jobTitle} ({PEOPLE.foluke.licenseText}) ·{" "}
                         <time dateTime={post.date}>{formatDate(post.date)}</time>
                         {post.updated && (
                              <>
                                   {" "}
                                   · Updated{" "}
                                   <time dateTime={post.updated}>
                                        {formatDate(post.updated)}
                                   </time>
                              </>
                         )}{" "}
                         · {post.readingMinutes} min read
                    </p>

                    <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
                         {post.description}
                    </p>

                    <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-border/60">
                         <Image
                              src={post.cover}
                              alt={post.coverAlt}
                              fill
                              priority
                              sizes="(max-width: 768px) 100vw, 768px"
                              className="object-cover"
                         />
                    </div>

                    {video && (
                         <div className="mt-10">
                              <VideoPlayer
                                   id={video.id}
                                   title={video.title}
                                   thumbnail={thumbnailUrl(video)}
                              />
                              <p className="mt-2 text-xs text-muted-foreground">
                                   Watch the video, or read on.{" "}
                                   <Link
                                        href={`/videos/${video.slug}`}
                                        className="underline underline-offset-4"
                                   >
                                        Video summary
                                   </Link>
                              </p>
                         </div>
                    )}

                    <div className="mt-6">{content}</div>

                    {post.faqs?.length ? (
                         <section className="mt-14">
                              <h2 className="font-display text-3xl font-semibold tracking-tight">
                                   Frequently asked questions
                              </h2>
                              <dl className="mt-6 space-y-6">
                                   {post.faqs.map((f) => (
                                        <div key={f.q}>
                                             <dt className="font-medium">{f.q}</dt>
                                             <dd className="mt-1 leading-relaxed text-muted-foreground">
                                                  {f.a}
                                             </dd>
                                        </div>
                                   ))}
                              </dl>
                         </section>
                    ) : null}

                    <section className="mt-14 rounded-2xl border border-primary/30 bg-primary/5 p-8">
                         <h2 className="font-display text-2xl">
                              Want to see what fits your family?
                         </h2>
                         <p className="mt-2 text-muted-foreground">
                              Book a free, no-obligation needs analysis with a
                              licensed advisor.
                         </p>
                         <div className="mt-5 flex flex-wrap items-center gap-4">
                              <Link
                                   href={SITE.booking}
                                   target="_blank"
                                   rel="noopener noreferrer"
                                   className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                              >
                                   <CalendarCheck className="h-4 w-4" />
                                   Book a free consultation
                              </Link>
                              {service && (
                                   <Link
                                        href={`/services/${service.slug}`}
                                        className="text-sm text-primary underline underline-offset-4"
                                   >
                                        Learn more: {service.name}
                                   </Link>
                              )}
                         </div>
                    </section>

                    {related.length > 0 && (
                         <section className="mt-14">
                              <h2 className="font-display text-2xl">Keep reading</h2>
                              <ul className="mt-4 space-y-2">
                                   {related.map((r) => (
                                        <li key={r.slug}>
                                             <Link
                                                  href={`/blog/${r.slug}`}
                                                  className="text-primary underline underline-offset-4"
                                             >
                                                  {r.title}
                                             </Link>
                                        </li>
                                   ))}
                              </ul>
                         </section>
                    )}

                    <p className="mt-14 border-t border-border/60 pt-6 text-xs leading-relaxed text-muted-foreground">
                         {DISCLAIMER}
                    </p>
               </article>
          </main>
     );
}
