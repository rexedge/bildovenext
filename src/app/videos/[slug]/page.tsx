import JsonLd from "@/components/seo/json-ld";
import VideoPlayer from "@/components/videos/video-player";
import {
     VIDEOS,
     getVideo,
     thumbnailUrl,
     videoSchema,
     youtubeWatchUrl,
} from "@/data/videos";
import { breadcrumbSchema, buildMetadata, faqSchema } from "@/lib/seo";
import { DISCLAIMER, PEOPLE, SITE } from "@/lib/site";
import { CalendarCheck } from "lucide-react";
import { notFound } from "next/navigation";
import Link from "next/link";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
     return VIDEOS.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: Props) {
     const { slug } = await params;
     const v = getVideo(slug);
     if (!v) return {};
     return buildMetadata({
          title: v.title,
          description: v.description,
          path: `/videos/${v.slug}`,
          image: thumbnailUrl(v),
     });
}

export default async function VideoPage({ params }: Props) {
     const { slug } = await params;
     const v = getVideo(slug);
     if (!v) notFound();

     const others = VIDEOS.filter((o) => o.id !== v.id);

     return (
          <main className="flex min-h-screen flex-col">
               <JsonLd
                    data={[
                         videoSchema(v),
                         faqSchema(v.faqs),
                         breadcrumbSchema([
                              { name: "Home", path: "/" },
                              { name: "Videos", path: "/videos" },
                              { name: v.title, path: `/videos/${v.slug}` },
                         ]),
                    ]}
               />

               <article className="container mx-auto max-w-4xl px-6 pb-24 pt-12 md:pt-20">
                    <nav
                         aria-label="Breadcrumb"
                         className="mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground"
                    >
                         <Link href="/videos" className="hover:text-primary">
                              ← All videos
                         </Link>
                    </nav>

                    <h1 className="text-balance font-display text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
                         {v.title}
                    </h1>
                    <p className="mt-4 text-sm text-muted-foreground">
                         By{" "}
                         <Link
                              href="/profile"
                              className="text-foreground underline underline-offset-4"
                         >
                              {PEOPLE.foluke.name}
                         </Link>
                         , {PEOPLE.foluke.jobTitle} ({PEOPLE.foluke.licenseText}) ·{" "}
                         <time dateTime={v.uploadDate}>
                              {new Date(v.uploadDate).toLocaleDateString(
                                   "en-US",
                                   {
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                        timeZone: "UTC",
                                   },
                              )}
                         </time>
                    </p>

                    <div className="mt-8">
                         <VideoPlayer
                              id={v.id}
                              title={v.title}
                              thumbnail={thumbnailUrl(v)}
                         />
                         <p className="mt-3 text-xs text-muted-foreground">
                              Prefer YouTube?{" "}
                              <a
                                   href={youtubeWatchUrl(v)}
                                   target="_blank"
                                   rel="noopener noreferrer"
                                   className="underline underline-offset-4"
                              >
                                   Watch it there
                              </a>
                              .
                         </p>
                    </div>

                    <section className="mt-12 space-y-4">
                         <h2 className="font-display text-2xl">
                              Summary
                         </h2>
                         {v.summary.map((p) => (
                              <p
                                   key={p}
                                   className="leading-relaxed text-foreground/90"
                              >
                                   {p}
                              </p>
                         ))}
                    </section>

                    <section className="mt-12">
                         <h2 className="font-display text-2xl">
                              Key takeaways
                         </h2>
                         <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed">
                              {v.takeaways.map((t) => (
                                   <li key={t}>{t}</li>
                              ))}
                         </ul>
                    </section>

                    <section className="mt-12">
                         <h2 className="font-display text-2xl">
                              Frequently asked questions
                         </h2>
                         <dl className="mt-6 space-y-6">
                              {v.faqs.map((f) => (
                                   <div key={f.q}>
                                        <dt className="font-medium">{f.q}</dt>
                                        <dd className="mt-1 leading-relaxed text-muted-foreground">
                                             {f.a}
                                        </dd>
                                   </div>
                              ))}
                         </dl>
                    </section>

                    <section className="mt-14 rounded-2xl border border-primary/30 bg-primary/5 p-8">
                         <h2 className="font-display text-2xl">
                              Want to see what fits your family?
                         </h2>
                         <p className="mt-2 text-muted-foreground">
                              Book a free, no-obligation needs analysis with a
                              licensed advisor.
                         </p>
                         <Link
                              href={SITE.booking}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                         >
                              <CalendarCheck className="h-4 w-4" />
                              Book a free consultation
                         </Link>
                    </section>

                    {others.length > 0 && (
                         <section className="mt-14">
                              <h2 className="font-display text-2xl">
                                   More videos
                              </h2>
                              <ul className="mt-4 space-y-2">
                                   {others.map((o) => (
                                        <li key={o.id}>
                                             <Link
                                                  href={`/videos/${o.slug}`}
                                                  className="text-primary underline underline-offset-4"
                                             >
                                                  {o.title}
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
