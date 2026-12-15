import JsonLd from "@/components/seo/json-ld";
import { HOME_FAQS } from "@/data/faqs";
import { faqSchema } from "@/lib/seo";
import { DISCLAIMER } from "@/lib/site";
import { Plus } from "lucide-react";

export default function FaqSection() {
     return (
          <section
               id="faq"
               aria-labelledby="faq-heading"
               className="relative py-24 md:py-32"
          >
               <JsonLd data={faqSchema(HOME_FAQS)} />
               <div className="container mx-auto max-w-4xl px-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                         /Questions
                    </p>
                    <h2
                         id="faq-heading"
                         className="mt-4 text-balance font-display text-4xl font-semibold leading-tight tracking-tight md:text-6xl"
                    >
                         Answers to what families{" "}
                         <span className="italic text-primary">ask most.</span>
                    </h2>

                    {/* <details> keeps every answer in the HTML (crawlers and AI read it) with no JS */}
                    <div className="mt-12 divide-y divide-border/60 border-y border-border/60">
                         {HOME_FAQS.map((f) => (
                              <details key={f.q} className="group py-5">
                                   <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left font-display text-lg md:text-xl [&::-webkit-details-marker]:hidden">
                                        {f.q}
                                        <Plus className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45" />
                                   </summary>
                                   <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                                        {f.a}
                                   </p>
                              </details>
                         ))}
                    </div>

                    <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
                         {DISCLAIMER}
                    </p>
               </div>
          </section>
     );
}
