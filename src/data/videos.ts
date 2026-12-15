import { SITE } from "@/lib/site";

export type VideoFaq = { q: string; a: string };

export type VideoEntry = {
     /** YouTube video id */
     id: string;
     slug: string;
     /** Exact YouTube title */
     title: string;
     /** 1–2 sentence description used for meta + schema */
     description: string;
     /** ISO date (from the channel's public feed) */
     uploadDate: string;
     topics: string[];
     summary: string[];
     takeaways: string[];
     faqs: VideoFaq[];
};

/**
 * Seed list. Append new videos here (newest first).
 * Summaries are written from the presenter's own transcript, reviewed for
 * compliance wording. Add `duration` (ISO 8601, e.g. "PT4M30S") when known.
 */
export const VIDEOS: VideoEntry[] = [
     {
          id: "jdo2j1f1zQY",
          slug: "supplement-your-retirement-income",
          title: "Supplement your Retirement income",
          description:
               "Worried about outliving your retirement savings? Learn how indexed universal life (IUL) insurance can be used as one tool to supplement retirement income, with growth potential and protection from direct market losses.",
          uploadDate: "2025-01-07",
          topics: ["Retirement planning", "IUL"],
          summary: [
               "This short message is for people in their late 40s, 50s and 60s who are concerned about running out of income in retirement.",
               "It introduces indexed universal life (IUL) insurance as one strategy to consider: a policy designed to offer growth potential linked to a market index, without direct exposure to market losses, along with the possibility of tax-advantaged income and a death benefit for loved ones.",
               "Every strategy has trade-offs, including caps, fees and funding requirements, so the right fit depends on a personal needs analysis.",
          ],
          takeaways: [
               "Outliving retirement income is a common concern for people in their late 40s to 60s.",
               "IUL is one option that may supplement other retirement income sources.",
               "Policies can offer growth potential linked to an index, with protection from direct market losses.",
               "Income can be tax-advantaged when a policy is structured and funded properly under current tax law.",
               "A needs analysis shows whether it fits your situation.",
          ],
          faqs: [
               {
                    q: "Can life insurance help with retirement income?",
                    a: "Certain permanent life insurance policies, such as indexed universal life (IUL), build cash value that may be accessed through policy loans or withdrawals, which some people use to supplement retirement income. Suitability depends on your goals, budget and health.",
               },
               {
                    q: "Does an IUL policy lose money when the stock market falls?",
                    a: "An IUL credits interest based on a market index but is not invested directly in the market, so index declines do not directly reduce your cash value. Policy charges still apply, and credited interest is subject to caps and participation rates.",
               },
               {
                    q: "Who should consider an IUL for retirement?",
                    a: "People who have already considered other retirement savings, want a death benefit for their family, and can fund a policy consistently over time. A licensed professional can run a needs analysis to check the fit.",
               },
          ],
     },
     {
          id: "U-edHf4YXLA",
          slug: "life-insurance-myths-and-misconceptions",
          title: "Life Insurance: Busting the Myths with Bildove Financial Solutions",
          description:
               "Foluke Oladipo, a licensed financial professional, answers common life insurance myths: cost, who needs coverage, group vs. personal policies, term vs. permanent, and how indexed universal life (IUL) works.",
          uploadDate: "2024-07-25",
          topics: ["Life insurance", "IUL", "Myths"],
          summary: [
               "Foluke Oladipo, a licensed financial professional, addresses the most common misconceptions about life insurance, with a focus on indexed universal life (IUL).",
               "The key idea: cost and coverage depend on a proper needs analysis based on your income, your family and your goals. A well-structured policy is designed around those needs, not a one-size-fits-all product.",
               "The video also explains living benefits, the limits of employer group coverage, the difference between term and permanent insurance, and why every household member can benefit from coverage.",
          ],
          takeaways: [
               "Cost depends on your needs analysis, so it is not a fixed price.",
               "Coverage is not only for breadwinners. Every family member can benefit.",
               "Some permanent policies include living benefits that can pay while you are alive, if you qualify under the policy terms (for example for a covered illness such as stroke, heart attack or cancer).",
               "Employer group life insurance usually ends when you leave the job and is mainly meant for your beneficiaries.",
               "Term covers a set number of years. Permanent coverage is designed to last your lifetime and can build cash value.",
               "Premiums are generally lowest when you are young and healthy.",
               "Ask questions, understand your policy, and review it with your agent at least once a year.",
          ],
          faqs: [
               {
                    q: "Is life insurance too expensive?",
                    a: "It depends on your needs analysis. When coverage is tailored to your income, family and goals, many households find a policy that fits their budget.",
               },
               {
                    q: "Is life insurance only for the breadwinner?",
                    a: "No. Every member of a household, including a spouse and children, can benefit from coverage.",
               },
               {
                    q: "Does life insurance only pay out when you die?",
                    a: "Not always. Some permanent policies include living benefits (accelerated death benefits) that can pay out while you are alive if you are diagnosed with a qualifying condition, subject to the policy terms.",
               },
               {
                    q: "Is my employer's group life insurance enough?",
                    a: "Usually it is not. Group coverage typically ends when you leave the job and is generally intended for your beneficiaries rather than for your personal needs.",
               },
               {
                    q: "What is the difference between term and permanent life insurance?",
                    a: "Term life covers a fixed period, such as 10 to 30 years. Permanent life insurance, including IUL, is designed to last your lifetime and can build cash value.",
               },
               {
                    q: "Is life insurance only for older people?",
                    a: "No. Premiums are usually lowest when you are young and healthy, and many families also buy coverage for their children.",
               },
               {
                    q: "How often should I review my life insurance policy?",
                    a: "At least once a year with your agent, to make sure it still matches your needs and that it is being funded as planned.",
               },
          ],
     },
];

export const getVideo = (slug: string) => VIDEOS.find((v) => v.slug === slug);

export const videoUrl = (v: VideoEntry) => `${SITE.url}/videos/${v.slug}`;
export const youtubeWatchUrl = (v: VideoEntry) =>
     `https://www.youtube.com/watch?v=${v.id}`;
export const youtubeEmbedUrl = (v: VideoEntry) =>
     `https://www.youtube-nocookie.com/embed/${v.id}`;
export const thumbnailUrl = (v: VideoEntry) =>
     `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;

export function videoSchema(v: VideoEntry) {
     return {
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: v.title,
          description: v.description,
          thumbnailUrl: [thumbnailUrl(v)],
          uploadDate: v.uploadDate,
          embedUrl: youtubeEmbedUrl(v),
          contentUrl: youtubeWatchUrl(v),
          url: videoUrl(v),
          inLanguage: "en-US",
          publisher: { "@id": `${SITE.url}/#organization` },
     };
}
