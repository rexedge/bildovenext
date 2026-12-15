import type { VideoFaq } from "./videos";

/**
 * Home-page FAQ. Each answer opens with a direct, self-contained sentence
 * (what answer engines quote), then adds context. Keep claims compliant:
 * no guarantees, "tax-advantaged" not "tax-free", mention policy terms.
 */
export const HOME_FAQS: VideoFaq[] = [
     {
          q: "What does Bildove Financial Services do?",
          a: "Bildove Financial Services helps individuals and families protect their income, plan for retirement, and build a legacy through life insurance and financial education. Our licensed professionals start with a needs analysis so recommendations fit your income, family and goals.",
     },
     {
          q: "Is the first consultation really free?",
          a: "Yes. The consultation and financial education are free and come with no obligation. You only decide on a product if it genuinely fits your needs.",
     },
     {
          q: "Which states do you serve?",
          a: "We are licensed in all 50 states, so we can help families nationwide. Consultations are held by phone or video, so you do not need to be local.",
     },
     {
          q: "What is indexed universal life (IUL) insurance?",
          a: "Indexed universal life (IUL) is a type of permanent life insurance that pays a death benefit and builds cash value linked to the performance of a market index, without being invested directly in the market. Credited interest is subject to caps, participation rates and policy charges, so the structure matters.",
     },
     {
          q: "How much does life insurance cost?",
          a: "It depends on your needs analysis, which looks at your income, your family and your goals. The cost also depends on your age, health and the type and amount of coverage. Premiums are generally lowest when you are young and healthy.",
     },
     {
          q: "Do I need life insurance if my employer already provides it?",
          a: "Usually yes. Employer group life insurance typically ends when you leave the job and is generally meant for your beneficiaries. A personal policy stays with you and can be built around your own needs.",
     },
     {
          q: "What is the difference between term and permanent life insurance?",
          a: "Term life insurance covers a fixed period, such as 10 to 30 years. Permanent life insurance, which includes IUL, is designed to last your lifetime and can build cash value you may be able to access while you are alive.",
     },
     {
          q: "What are living benefits?",
          a: "Living benefits, also called accelerated death benefits, are policy features that can pay out while you are still alive if you are diagnosed with a qualifying condition, such as a stroke, heart attack or cancer. Eligibility and amounts depend on the policy terms.",
     },
     {
          q: "Can life insurance help with retirement income?",
          a: "Certain permanent policies build cash value that may be accessed through policy loans or withdrawals, and some people use this to supplement other retirement income. It is not right for everyone, which is why we begin with a needs analysis.",
     },
     {
          q: "What should I prepare for my consultation?",
          a: "A rough picture of your household income, monthly budget, family situation and any coverage you already have is enough. We will walk through the rest together.",
     },
];

export const HOW_IT_WORKS = [
     {
          step: "01",
          title: "Free consultation",
          body: "Book a call at a time that suits you. We learn about your family, income and goals. No cost, no pressure.",
     },
     {
          step: "02",
          title: "Personalized needs analysis",
          body: "We review your situation and show options built around your needs and budget, explained in plain English.",
     },
     {
          step: "03",
          title: "You decide",
          body: "Take your time. If a plan fits, we set it up and review it with you every year. If not, you keep the education.",
     },
];
