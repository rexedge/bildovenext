import type { Metadata } from "next";
import { PEOPLE, SAME_AS, SITE } from "./site";

type PageSeo = {
     title: string;
     description: string;
     /** Path beginning with "/" — used for canonical + og:url */
     path: string;
     image?: string;
     noindex?: boolean;
     type?: "website" | "article" | "video.other";
};

/** Per-page metadata with a correct self-referencing canonical. */
export function buildMetadata({
     title,
     description,
     path,
     image = SITE.ogImage,
     noindex,
     type = "website",
}: PageSeo): Metadata {
     const url = `${SITE.url}${path}`;
     return {
          title,
          description,
          alternates: { canonical: url },
          openGraph: {
               title,
               description,
               url,
               siteName: SITE.name,
               type: type === "video.other" ? "website" : type,
               images: [{ url: image }],
          },
          twitter: {
               card: "summary_large_image",
               title,
               description,
               images: [image],
          },
          ...(noindex && { robots: { index: false, follow: true } }),
     };
}

const ORG_ID = `${SITE.url}/#organization`;
const PERSON_ID = `${SITE.url}/#foluke-oladipo`;

export function organizationSchema() {
     return {
          "@context": "https://schema.org",
          "@graph": [
               {
                    "@type": ["FinancialService", "InsuranceAgency"],
                    "@id": ORG_ID,
                    name: SITE.name,
                    alternateName: SITE.shortName,
                    url: SITE.url,
                    logo: `${SITE.url}/bildoveLogo1.png`,
                    image: `${SITE.url}${SITE.ogImage}`,
                    description: SITE.description,
                    email: SITE.email,
                    telephone: SITE.phoneE164,
                    address: { "@type": "PostalAddress", ...SITE.address },
                    areaServed: { "@type": "Country", name: "United States" },
                    priceRange: "Free consultation",
                    sameAs: SAME_AS,
                    employee: { "@id": PERSON_ID },
                    knowsAbout: [
                         "Life insurance",
                         "Indexed universal life insurance",
                         "Retirement planning",
                         "Mortgage protection",
                         "Final expense insurance",
                         "Financial literacy",
                    ],
               },
               {
                    "@type": "WebSite",
                    "@id": `${SITE.url}/#website`,
                    url: SITE.url,
                    name: SITE.name,
                    publisher: { "@id": ORG_ID },
                    inLanguage: "en-US",
               },
               {
                    "@type": "Person",
                    "@id": PERSON_ID,
                    name: PEOPLE.foluke.name,
                    jobTitle: PEOPLE.foluke.jobTitle,
                    url: PEOPLE.foluke.url,
                    image: PEOPLE.foluke.image,
                    worksFor: { "@id": ORG_ID },
                    sameAs: [SITE.personLinkedIn],
                    hasCredential: {
                         "@type": "EducationalOccupationalCredential",
                         credentialCategory: "license",
                         name: "Georgia Resident Insurance Agent: Life; Accident & Sickness",
                         identifier: PEOPLE.foluke.licenseNumber,
                         validUntil: PEOPLE.foluke.licenseExpires,
                         recognizedBy: {
                              "@type": "GovernmentOrganization",
                              name: "Georgia Department of Insurance",
                         },
                    },
               },
          ],
     };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
     return {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((it, i) => ({
               "@type": "ListItem",
               position: i + 1,
               name: it.name,
               item: `${SITE.url}${it.path}`,
          })),
     };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
     return {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
               "@type": "Question",
               name: f.q,
               acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
     };
}

export { ORG_ID, PERSON_ID };
