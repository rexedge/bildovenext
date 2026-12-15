import JsonLd from "@/components/seo/json-ld";
import { VIDEOS, thumbnailUrl, videoUrl } from "@/data/videos";
import { breadcrumbSchema, buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { ArrowUpRight, Play } from "lucide-react";
import Link from "next/link";

export const metadata = buildMetadata({
     title: "Videos: Life Insurance & Retirement Explained",
     description:
          "Short, plain-English videos from a licensed financial professional on life insurance, indexed universal life (IUL), retirement income and protecting your family.",
     path: "/videos",
});

const formatDate = (iso: string) =>
     new Date(iso).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
          timeZone: "UTC",
     });

export default function VideosPage() {
     return (
          <main className="flex min-h-screen flex-col">
               <JsonLd
                    data={[
                         breadcrumbSchema([
                              { name: "Home", path: "/" },
                              { name: "Videos", path: "/videos" },
                         ]),
                         {
                              "@context": "https://schema.org",
                              "@type": "CollectionPage",
                              name: "Bildove Financial Videos",
                              url: `${SITE.url}/videos`,
                              mainEntity: {
                                   "@type": "ItemList",
                                   itemListElement: VIDEOS.map((v, i) => ({
                                        "@type": "ListItem",
                                        position: i + 1,
                                        url: videoUrl(v),
                                        name: v.title,
                                   })),
                              },
                         },
                    ]}
               />

               <section className="relative isolate overflow-hidden pb-12 pt-16 md:pb-20 md:pt-24">
                    <div className="absolute inset-0 -z-10 gradient-mesh" />
                    <div className="container mx-auto px-6">
                         <span className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
                              <Play className="h-3 w-3 fill-current" />
                              Watch &amp; learn
                         </span>
                         <h1 className="text-balance font-display text-[12vw] font-semibold leading-[0.95] tracking-[-0.04em] sm:text-[8vw] lg:text-[6rem]">
                              Money &amp; insurance,{" "}
                              <span className="italic text-primary">
                                   explained.
                              </span>
                         </h1>
                         <p className="mt-8 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
                              Short videos from a licensed financial
                              professional that answer the questions families
                              ask most: life insurance, indexed universal
                              life, and planning for retirement.
                         </p>
                    </div>
               </section>

               <section className="container mx-auto px-6 pb-24">
                    <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                         {VIDEOS.map((v) => (
                              <li key={v.id}>
                                   <Link
                                        href={`/videos/${v.slug}`}
                                        className="group block overflow-hidden rounded-2xl border border-border/60 bg-card/40 transition-all hover:-translate-y-1 hover:border-primary/60"
                                   >
                                        <div className="relative aspect-video bg-black">
                                             {/* eslint-disable-next-line @next/next/no-img-element */}
                                             <img
                                                  src={thumbnailUrl(v)}
                                                  alt={v.title}
                                                  loading="lazy"
                                                  className="h-full w-full object-cover"
                                             />
                                             <span className="absolute inset-0 flex items-center justify-center">
                                                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform group-hover:scale-110">
                                                       <Play className="ml-0.5 h-6 w-6 fill-current" />
                                                  </span>
                                             </span>
                                        </div>
                                        <div className="space-y-3 p-6">
                                             <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                                                  {formatDate(v.uploadDate)}
                                             </p>
                                             <h2 className="font-display text-xl leading-snug">
                                                  {v.title}
                                             </h2>
                                             <p className="line-clamp-3 text-sm text-muted-foreground">
                                                  {v.description}
                                             </p>
                                             <span className="inline-flex items-center gap-1 text-sm text-primary">
                                                  Watch &amp; read summary
                                                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                                             </span>
                                        </div>
                                   </Link>
                              </li>
                         ))}
                    </ul>

                    <p className="mt-12 text-sm text-muted-foreground">
                         More on our{" "}
                         <a
                              href={SITE.socials.youtube}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary underline underline-offset-4"
                         >
                              YouTube channel
                         </a>
                         .
                    </p>
               </section>
          </main>
     );
}
