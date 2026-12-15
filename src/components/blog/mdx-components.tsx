import VideoPlayer from "@/components/videos/video-player";
import { cn } from "@/lib/utils";
import { AlertTriangle, Info } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const textOf = (node: ReactNode): string =>
     typeof node === "string"
          ? node
          : Array.isArray(node)
            ? node.map(textOf).join("")
            : node && typeof node === "object" && "props" in node
              ? textOf((node as { props: { children?: ReactNode } }).props.children)
              : "";

const slugify = (s: string) =>
     s
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");

/* ---------- Custom blocks authors can use inside .mdx ---------- */

/** <Figure src="/x.jpg" alt="..." caption="..." /> */
export function Figure({
     src,
     alt,
     caption,
}: {
     src: string;
     alt: string;
     caption?: string;
}) {
     return (
          <figure className="my-10">
               <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border/60">
                    <Image
                         src={src}
                         alt={alt}
                         fill
                         sizes="(max-width: 768px) 100vw, 768px"
                         className="object-cover"
                    />
               </div>
               {caption && (
                    <figcaption className="mt-3 text-center text-sm text-muted-foreground">
                         {caption}
                    </figcaption>
               )}
          </figure>
     );
}

/** <Gallery images={[{ src, alt, caption }]} /> responsive grid of images */
export function Gallery({
     images,
}: {
     images: { src: string; alt: string; caption?: string }[];
}) {
     return (
          <div className="my-10 grid gap-4 sm:grid-cols-2">
               {images.map((img) => (
                    <figure key={img.src}>
                         <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border/60">
                              <Image
                                   src={img.src}
                                   alt={img.alt}
                                   fill
                                   sizes="(max-width: 640px) 100vw, 384px"
                                   className="object-cover"
                              />
                         </div>
                         {img.caption && (
                              <figcaption className="mt-2 text-sm text-muted-foreground">
                                   {img.caption}
                              </figcaption>
                         )}
                    </figure>
               ))}
          </div>
     );
}

/** <YouTube id="abc" title="..." /> click-to-play, loads nothing until pressed */
export function YouTube({ id, title }: { id: string; title: string }) {
     return (
          <div className="my-10">
               <VideoPlayer
                    id={id}
                    title={title}
                    thumbnail={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
               />
          </div>
     );
}

/** <Callout type="note|warning" title="...">text</Callout> */
export function Callout({
     type = "note",
     title,
     children,
}: {
     type?: "note" | "warning";
     title?: string;
     children: ReactNode;
}) {
     const Icon = type === "warning" ? AlertTriangle : Info;
     return (
          <aside
               className={cn(
                    "my-8 flex gap-4 rounded-2xl border p-5",
                    type === "warning"
                         ? "border-accent/40 bg-accent/5"
                         : "border-primary/30 bg-primary/5",
               )}
          >
               <Icon
                    className={cn(
                         "mt-0.5 h-5 w-5 shrink-0",
                         type === "warning" ? "text-accent" : "text-primary",
                    )}
               />
               <div className="leading-relaxed [&>p]:m-0">
                    {title && <p className="mb-1 font-medium">{title}</p>}
                    {children}
               </div>
          </aside>
     );
}

/* ---------- Styling for standard markdown elements ---------- */

export const mdxComponents = {
     Figure,
     Gallery,
     YouTube,
     Callout,
     h2: ({ children }: ComponentProps<"h2">) => (
          <h2
               id={slugify(textOf(children))}
               className="mb-4 mt-14 scroll-mt-24 font-display text-3xl font-semibold tracking-tight md:text-4xl"
          >
               {children}
          </h2>
     ),
     h3: ({ children }: ComponentProps<"h3">) => (
          <h3
               id={slugify(textOf(children))}
               className="mb-3 mt-10 scroll-mt-24 font-display text-2xl"
          >
               {children}
          </h3>
     ),
     p: (props: ComponentProps<"p">) => (
          <p className="my-5 text-lg leading-[1.75] text-foreground/90" {...props} />
     ),
     ul: (props: ComponentProps<"ul">) => (
          <ul className="my-5 list-disc space-y-2 pl-6 text-lg leading-relaxed" {...props} />
     ),
     ol: (props: ComponentProps<"ol">) => (
          <ol className="my-5 list-decimal space-y-2 pl-6 text-lg leading-relaxed" {...props} />
     ),
     a: ({ href = "", children, ...rest }: ComponentProps<"a">) => {
          const cls = "text-primary underline underline-offset-4 hover:opacity-80";
          return href.startsWith("/") || href.startsWith("#") ? (
               <Link href={href} className={cls}>
                    {children}
               </Link>
          ) : (
               <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cls}
                    {...rest}
               >
                    {children}
               </a>
          );
     },
     blockquote: (props: ComponentProps<"blockquote">) => (
          <blockquote
               className="my-8 border-l-4 border-primary pl-6 font-display text-xl italic text-foreground/80"
               {...props}
          />
     ),
     hr: () => <hr className="my-12 border-border/60" />,
     strong: (props: ComponentProps<"strong">) => (
          <strong className="font-semibold text-foreground" {...props} />
     ),
     table: (props: ComponentProps<"table">) => (
          <div className="my-8 overflow-x-auto rounded-xl border border-border/60">
               <table className="w-full text-left text-base" {...props} />
          </div>
     ),
     th: (props: ComponentProps<"th">) => (
          <th className="bg-secondary/60 px-4 py-3 font-medium" {...props} />
     ),
     td: (props: ComponentProps<"td">) => (
          <td className="border-t border-border/60 px-4 py-3 align-top" {...props} />
     ),
};
