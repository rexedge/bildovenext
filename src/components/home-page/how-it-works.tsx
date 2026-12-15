import { HOW_IT_WORKS } from "@/data/faqs";
import { SITE } from "@/lib/site";
import { CalendarCheck } from "lucide-react";
import Link from "next/link";

export default function HowItWorks() {
     return (
          <section
               aria-labelledby="how-heading"
               className="relative bg-secondary/50 py-24 md:py-32"
          >
               <div className="container mx-auto px-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                         /How it works
                    </p>
                    <h2
                         id="how-heading"
                         className="mt-4 max-w-3xl text-balance font-display text-4xl font-semibold leading-tight tracking-tight md:text-6xl"
                    >
                         Three simple steps to a{" "}
                         <span className="italic text-primary">plan that fits.</span>
                    </h2>

                    <ol className="mt-14 grid gap-6 md:grid-cols-3">
                         {HOW_IT_WORKS.map((s) => (
                              <li
                                   key={s.step}
                                   className="rounded-2xl border border-border/60 bg-card/40 p-8"
                              >
                                   <span className="font-mono text-sm text-primary">
                                        {s.step}
                                   </span>
                                   <h3 className="mt-4 font-display text-2xl">
                                        {s.title}
                                   </h3>
                                   <p className="mt-3 leading-relaxed text-muted-foreground">
                                        {s.body}
                                   </p>
                              </li>
                         ))}
                    </ol>

                    <Link
                         href={SITE.booking}
                         target="_blank"
                         rel="noopener noreferrer"
                         className="mt-12 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                    >
                         <CalendarCheck className="h-4 w-4" />
                         Book your free consultation
                    </Link>
               </div>
          </section>
     );
}
