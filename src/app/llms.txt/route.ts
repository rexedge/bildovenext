import { SERVICE_PAGES, servicePageUrl } from "@/data/service-pages";
import { getAllPosts } from "@/lib/blog";
import { VIDEOS, videoUrl } from "@/data/videos";
import { PEOPLE, SITE } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
     const body = `# ${SITE.name}

> ${SITE.description}

${SITE.name} is a licensed financial services agency serving clients in all 50 U.S. states. Education is free and there is no obligation. Content is educational and is not tax, legal, or investment advice.

## Who we are
- Advisor: ${PEOPLE.foluke.name}, ${PEOPLE.foluke.jobTitle}, ${PEOPLE.foluke.licenseText} (${PEOPLE.foluke.url})
- Location: ${SITE.address.addressLocality}, ${SITE.address.addressRegion} (serves clients nationwide by phone and video)
- Phone: ${SITE.phoneE164}
- Email: ${SITE.email}
- Book a free consultation: ${SITE.booking}
- YouTube: ${SITE.socials.youtube}
- Facebook: ${SITE.socials.facebook}
- Instagram: ${SITE.socials.instagram}
- LinkedIn (Foluke Oladipo): ${SITE.personLinkedIn}

## Key pages
- [About](${SITE.url}/about): who we are and how we work
- [Services](${SITE.url}/services): what we help with
- [Products](${SITE.url}/products): life insurance and related solutions
- [Videos](${SITE.url}/videos): plain-English explainers on life insurance and retirement
- [Contact](${SITE.url}/contact): reach us or book a call

## Service guides
${SERVICE_PAGES.map((s) => `- [${s.name}](${servicePageUrl(s)}): ${s.metaDescription}`).join("\n")}

## Blog
${getAllPosts().map((p) => `- [${p.title}](${SITE.url}/blog/${p.slug}): ${p.description}`).join("\n")}

## Videos
${VIDEOS.map((v) => `- [${v.title}](${videoUrl(v)}): ${v.description}`).join("\n")}
`;
     return new Response(body, {
          headers: { "Content-Type": "text/plain; charset=utf-8" },
     });
}
