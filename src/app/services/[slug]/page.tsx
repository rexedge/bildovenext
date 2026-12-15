import JsonLd from "@/components/seo/json-ld";
import {
     SERVICE_PAGES,
     getServicePage,
     servicePageUrl,
} from "@/data/service-pages";
import { breadcrumbSchema, buildMetadata, faqSchema, ORG_ID } from "@/lib/seo";
import { DISCLAIMER, SITE } from "@/lib/site";
import { CalendarCheck, Check } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
     return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
     const { slug } = await params;
     const s = getServicePage(slug);
     if (!s) return {};
     return buildMetadata({
          title: s.metaTitle,
          description: s.metaDescription,
          path: `/services/${s.slug}`,
     });
}

export default async function ServicePageRoute({ params }: Props) {
     const { slug } = await params;
     const s = getServicePage(slug);
     if (!s) notFound();

     return (
          <main className="flex min-h-screen flex-col">
               <JsonLd
                    data={[
                         {
                              "@context": "https://schema.org",
                              "@type": "Service",
                              name: s.name,
                              description: s.metaDescription,
                              url: servicePageUrl(s),
                              provider: { "@id": ORG_ID },
                              areaServed: {
                                   "@type": "Country",
                                   name: "United States",
                              },
                         },
                         faqSchema(s.faqs),
                         breadcrumbSchema([
                              { name: "Home", path: "/" },
                              { name: "Services", path: "/services" },
                              { name: s.name, path: `/services/${s.slug}` },
                         ]),
                    ]}
               />

               <section className="relative isolate overflow-hidden pb-16 pt-16 md:pb-24 md:pt-24">
                    <div className="absolute inset-0 -z-10 gradient-mesh" />
                    <div className="container mx-auto max-w-5xl px-6">
                         <nav
                              aria-label="Breadcrumb"
                              className="mb-8 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground"
                         >
                              <Link href="/services" className="hover:text-primary">
                                   ← All services
                              </Link>
                         </nav>
                         <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary">
                              {s.name}
                         </p>
                         <h1 className="mt-4 text-balance font-display text-5xl font-semibold leading-[0.95] tracking-[-0.03em] md:text-7xl">
                              {s.headline}
                         </h1>
                         <p className="mt-8 max-w-3xl rounded-2xl border border-primary/30 bg-primary/5 p-6 text-lg leading-relaxed">
                              {s.answer}
                         </p>
                         <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">
                              {s.intro}
                         </p>
                         <Link
                              href={SITE.booking}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                         >
                              <CalendarCheck className="h-4 w-4" />
                              Request my free review
                         </Link>
                    </div>
               </section>

               <section className="container mx-auto max-w-5xl px-6 py-16">
                    <h2 className="font-display text-3xl md:text-4xl">
                         How we help
                    </h2>
                    <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                         {s.help.map((h) => (
                              <div
                                   key={h.title}
                                   className="rounded-2xl border border-border/60 bg-card/40 p-6"
                              >
                                   <h3 className="font-display text-xl">
                                        {h.title}
                                   </h3>
                                   <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                        {h.body}
                                   </p>
                              </div>
                         ))}
                    </div>

                    <div className="mt-10 rounded-2xl border border-border/60 bg-secondary/50 p-6">
                         <h3 className="font-display text-xl">
                              {s.scopeNote.title}
                         </h3>
                         <p className="mt-2 leading-relaxed text-muted-foreground">
                              {s.scopeNote.body}
                         </p>
                    </div>
               </section>

               <section className="bg-secondary/50 py-16">
                    <div className="container mx-auto max-w-5xl px-6">
                         <h2 className="font-display text-3xl md:text-4xl">
                              How it works
                         </h2>
                         <ol className="mt-8 grid gap-6 md:grid-cols-3">
                              {s.steps.map((st, i) => (
                                   <li
                                        key={st.title}
                                        className="rounded-2xl border border-border/60 bg-card/40 p-6"
                                   >
                                        <span className="font-mono text-sm text-primary">
                                             {String(i + 1).padStart(2, "0")}
                                        </span>
                                        <h3 className="mt-3 font-display text-xl">
                                             {st.title}
                                        </h3>
                                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                             {st.body}
                                        </p>
                                   </li>
                              ))}
                         </ol>

                         <h3 className="mt-12 font-display text-2xl">
                              What to bring
                         </h3>
                         <ul className="mt-4 space-y-2">
                              {s.bring.map((b) => (
                                   <li key={b} className="flex gap-3">
                                        <Check className="mt-1 h-4 w-4 shrink-0 text-primary" />
                                        <span>{b}</span>
                                   </li>
                              ))}
                         </ul>
                    </div>
               </section>

               <section className="container mx-auto max-w-4xl px-6 py-16">
                    <h2 className="font-display text-3xl md:text-4xl">
                         Frequently asked questions
                    </h2>
                    <div className="mt-8 divide-y divide-border/60 border-y border-border/60">
                         {s.faqs.map((f) => (
                              <details key={f.q} className="group py-5">
                                   <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg [&::-webkit-details-marker]:hidden">
                                        {f.q}
                                        <span className="text-primary transition-transform group-open:rotate-45">
                                             +
                                        </span>
                                   </summary>
                                   <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                                        {f.a}
                                   </p>
                              </details>
                         ))}
                    </div>
                    <p className="mt-10 border-t border-border/60 pt-6 text-xs leading-relaxed text-muted-foreground">
                         {DISCLAIMER} We are insurance professionals, not
                         attorneys, and do not provide legal advice.
                    </p>
               </section>
          </main>
     );
}
