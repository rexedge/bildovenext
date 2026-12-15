import JsonLd from "@/components/seo/json-ld";
import { formatDate, getAllPosts } from "@/lib/blog";
import { breadcrumbSchema, buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";

export const metadata = buildMetadata({
     title: "Blog: Life Insurance, Retirement & Legacy Planning",
     description:
          "Plain-English articles from a licensed financial professional on life insurance, indexed universal life (IUL), retirement income and protecting your family.",
     path: "/blog",
});

export default function BlogIndex() {
     const posts = getAllPosts();
     return (
          <main className="flex min-h-screen flex-col">
               <JsonLd
                    data={[
                         breadcrumbSchema([
                              { name: "Home", path: "/" },
                              { name: "Blog", path: "/blog" },
                         ]),
                         {
                              "@context": "https://schema.org",
                              "@type": "Blog",
                              name: `${SITE.name} Blog`,
                              url: `${SITE.url}/blog`,
                              blogPost: posts.map((p) => ({
                                   "@type": "BlogPosting",
                                   headline: p.title,
                                   url: `${SITE.url}/blog/${p.slug}`,
                                   datePublished: p.date,
                              })),
                         },
                    ]}
               />

               <section className="relative isolate overflow-hidden pb-12 pt-16 md:pb-20 md:pt-24">
                    <div className="absolute inset-0 -z-10 gradient-mesh" />
                    <div className="container mx-auto px-6">
                         <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary">
                              /The blog
                         </p>
                         <h1 className="mt-4 text-balance font-display text-[12vw] font-semibold leading-[0.95] tracking-[-0.04em] sm:text-[8vw] lg:text-[6rem]">
                              Money &amp; insurance,{" "}
                              <span className="italic text-primary">in plain English.</span>
                         </h1>
                         <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                              Straight answers to the questions families ask us
                              most, written by a licensed professional.
                         </p>
                    </div>
               </section>

               <section className="container mx-auto px-6 pb-24">
                    {posts.length === 0 ? (
                         <p className="text-muted-foreground">
                              New articles are coming soon.
                         </p>
                    ) : (
                         <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                              {posts.map((p) => (
                                   <li key={p.slug}>
                                        <Link
                                             href={`/blog/${p.slug}`}
                                             className="group block h-full overflow-hidden rounded-2xl border border-border/60 bg-card/40 transition-all hover:-translate-y-1 hover:border-primary/60"
                                        >
                                             <div className="relative aspect-[16/10]">
                                                  <Image
                                                       src={p.cover}
                                                       alt={p.coverAlt}
                                                       fill
                                                       sizes="(max-width: 768px) 100vw, 33vw"
                                                       className="object-cover"
                                                  />
                                             </div>
                                             <div className="space-y-3 p-6">
                                                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                                                       {formatDate(p.date)} · {p.readingMinutes} min read
                                                  </p>
                                                  <h2 className="font-display text-xl leading-snug group-hover:text-primary">
                                                       {p.title}
                                                  </h2>
                                                  <p className="line-clamp-3 text-sm text-muted-foreground">
                                                       {p.description}
                                                  </p>
                                             </div>
                                        </Link>
                                   </li>
                              ))}
                         </ul>
                    )}
               </section>
          </main>
     );
}
