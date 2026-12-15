import { COMPANY_PROFILE } from "@/utils/const";

/**
 * Single source of truth for brand identity (name, address, phone, socials).
 * Keep NAP (name / address / phone) identical to the Google Business Profile.
 */
export const SITE = {
     url: "https://www.bildovefinancialservices.com",
     name: "Bildove Financial Services",
     shortName: "Bildove Financial",
     tagline: COMPANY_PROFILE.tagline,
     description:
          "Bildove Financial Services helps individuals and families across the United States protect income, plan for retirement, and build lasting legacies with personalized life insurance and financial strategies. Education is always free.",
     email: COMPANY_PROFILE.email,
     phone: COMPANY_PROFILE.phone,
     /** E.164 form for schema / tel: links */
     phoneE164: "+18032501030",
     // Home-based, service-area business: publish city/state only (no street).
     address: {
          addressLocality: "Lawrenceville",
          addressRegion: "GA",
          addressCountry: "US",
     },
     booking: COMPANY_PROFILE.calendly,
     /** Only real, verified profiles. Add Facebook/Instagram/LinkedIn here. */
     socials: {
          youtube: "https://www.youtube.com/@Bildovefinancialsolutions",
          facebook: "https://www.facebook.com/bildovefinancialsolutions/",
          instagram: "https://www.instagram.com/bildovefinancial/",
     },
     /** Foluke's personal profile: belongs to the Person entity, not the business */
     personLinkedIn: "https://www.linkedin.com/in/foluke71/",
     youtubeChannelId: "UC6pmPeAgV7p8i-3vpgnhnyQ",
     ogImage: "/opengraph-image.png",
} as const;

export const SAME_AS = Object.values(SITE.socials);

export const PEOPLE = {
     foluke: {
          name: "Foluke Oladipo",
          jobTitle: "Licensed Financial Professional",
          url: `${SITE.url}/profile`,
          image: `${SITE.url}/foluke.jpg`,
          // From the Georgia Department of Insurance license (Resident Agent;
          // Agent - Life; Agent - Accident & Sickness), valid to 2027-08-31.
          licenseNumber: "3492296",
          licenseState: "Georgia",
          licenseExpires: "2027-08-31",
          licenseText: "Georgia Insurance License #3492296",
     },
} as const;

export const DISCLAIMER =
     "For educational purposes only. This is not tax, legal, or investment advice. Policy features, benefits, and availability vary by carrier, state, and individual underwriting. Living benefits and cash value are subject to policy terms and conditions.";
