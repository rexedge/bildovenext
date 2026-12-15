"use client";

import { Play } from "lucide-react";
import { useState } from "react";

/**
 * Click-to-load YouTube player. Nothing from YouTube loads until the visitor
 * presses play, which keeps LCP / Core Web Vitals clean.
 */
export default function VideoPlayer({
     id,
     title,
     thumbnail,
}: {
     id: string;
     title: string;
     thumbnail: string;
}) {
     const [active, setActive] = useState(false);

     return (
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border/60 bg-black shadow-xl">
               {active ? (
                    <iframe
                         className="absolute inset-0 h-full w-full"
                         src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
                         title={title}
                         allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
                         allowFullScreen
                    />
               ) : (
                    <button
                         type="button"
                         onClick={() => setActive(true)}
                         aria-label={`Play video: ${title}`}
                         className="group absolute inset-0 h-full w-full"
                    >
                         {/* eslint-disable-next-line @next/next/no-img-element */}
                         <img
                              src={thumbnail}
                              alt={title}
                              className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
                              loading="eager"
                         />
                         <span className="absolute inset-0 flex items-center justify-center">
                              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-300 group-hover:scale-110">
                                   <Play className="ml-1 h-8 w-8 fill-current" />
                              </span>
                         </span>
                    </button>
               )}
          </div>
     );
}
