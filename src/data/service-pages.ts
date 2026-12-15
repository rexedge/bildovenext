import { SITE } from "@/lib/site";
import type { VideoFaq } from "./videos";

export type ServicePage = {
     slug: string;
     /** Short label for cards and nav */
     name: string;
     /** <title> (the site name is appended by the layout template) */
     metaTitle: string;
     metaDescription: string;
     headline: string;
     /** One quotable, self-contained answer shown near the top (AEO) */
     answer: string;
     intro: string;
     /** "How we help" cards */
     help: { title: string; body: string }[];
     /** Honest scope: what we do not do (legal / compliance) */
     scopeNote: { title: string; body: string };
     steps: { title: string; body: string }[];
     bring: string[];
     faqs: VideoFaq[];
};

export const SERVICE_PAGES: ServicePage[] = [
     {
          slug: "estate-planning",
          name: "Estate Planning & Legacy Protection",
          metaTitle: "Estate Planning & Legacy Protection",
          metaDescription:
               "Make sure the people you love are cared for and your wishes are clear. Beneficiary reviews, life insurance for legacy and estate liquidity, coordinated with your attorney. Free, no-obligation review.",
          headline: "Secure your family's future.",
          answer:
               "Estate planning is deciding who receives your assets and who makes decisions for you if you cannot. Life insurance and up-to-date beneficiary designations are a key part of it, because they can give your family cash quickly and generally pass directly to the people you name.",
          intro:
               "Most families have part of a plan: a work policy, an old beneficiary form, or a will that was never finished. A private legacy review shows where you are protected and where there are gaps, in one conversation, with clear next steps and no obligation.",
          help: [
               {
                    title: "Beneficiary review",
                    body: "We check that the beneficiaries on the policies we can advise on match your wishes today. Outdated forms, such as a former spouse or someone who has passed away, are among the most common and costly gaps.",
               },
               {
                    title: "Life insurance for legacy",
                    body: "Permanent life insurance, including indexed universal life (IUL), can be designed to leave a death benefit to your family. Features, caps and charges vary by carrier, so we explain the trade-offs in plain English.",
               },
               {
                    title: "Estate liquidity",
                    body: "Final expenses, debts, taxes and the costs of settling an estate come due quickly. A death benefit can help your family cover them without being forced to sell property in a hurry.",
               },
               {
                    title: "Income replacement",
                    body: "If your income is what keeps the household running, a needs analysis shows how much coverage would keep your family's plans on track.",
               },
               {
                    title: "Living benefits",
                    body: "Some permanent policies include living benefits that can pay while you are alive if you are diagnosed with a qualifying condition, subject to the policy terms, so your plan can help during illness as well as after death.",
               },
               {
                    title: "Final expense planning",
                    body: "Simple, affordable coverage that helps your family with funeral and end-of-life costs so those bills do not land on them.",
               },
          ],
          scopeNote: {
               title: "Where an attorney comes in",
               body: "We are licensed insurance professionals, not attorneys, and we do not draft wills, trusts or powers of attorney or give legal or tax advice. We focus on the insurance side of your plan and coordinate with your estate attorney and CPA. You are always free to keep your own advisers.",
          },
          steps: [
               {
                    title: "Request your review",
                    body: "Book a free call at a time that suits you. No cost and no obligation.",
               },
               {
                    title: "Private conversation",
                    body: "We walk through your family, your current coverage and your beneficiaries, and show where the gaps are.",
               },
               {
                    title: "Clear next steps in writing",
                    body: "You receive a plain-English summary of options to consider with your attorney and family. Take as long as you need.",
               },
          ],
          bring: [
               "Current life insurance policies and any annuity statements",
               "Beneficiary forms, if you have copies",
               "Your will or trust, if you already have one",
               "A rough list of major assets and debts",
               "Names of the people you want to protect",
          ],
          faqs: [
               {
                    q: "What is estate planning?",
                    a: "Estate planning is deciding who receives your assets and who makes legal and medical decisions for you if you cannot. A complete plan usually combines legal documents prepared by an attorney with insurance and correctly named beneficiaries.",
               },
               {
                    q: "Do I need an attorney for estate planning?",
                    a: "Yes, for legal documents such as a will, a trust or a power of attorney. We are insurance professionals, not attorneys, so we focus on life insurance and beneficiary planning and work alongside your attorney.",
               },
               {
                    q: "Does life insurance go through probate?",
                    a: "Generally, life insurance proceeds are paid directly to your named beneficiary rather than through your will, which can avoid probate delays. Exceptions apply if your estate is the beneficiary or no living beneficiary is named.",
               },
               {
                    q: "Is a life insurance death benefit taxable to my beneficiaries?",
                    a: "Under current federal law, a death benefit is generally received by beneficiaries free of income tax, but estate tax or state rules may apply in some situations. Please confirm your own situation with a tax professional.",
               },
               {
                    q: "How often should I review my beneficiaries?",
                    a: "Review them after any major life event, such as marriage, divorce, a birth, or a death in the family, and at least once a year.",
               },
               {
                    q: "Can I keep my own attorney or CPA?",
                    a: "Absolutely. We work alongside your existing advisers, and there is no pressure to change anything you are happy with.",
               },
               {
                    q: "Do you work with families outside Georgia?",
                    a: "Yes. We are licensed in all 50 states, and reviews are held by phone or video.",
               },
          ],
     },
     {
          slug: "indexed-universal-life",
          name: "Indexed Universal Life (IUL) Insurance",
          metaTitle: "Indexed Universal Life (IUL) Insurance Explained",
          metaDescription:
               "What indexed universal life (IUL) insurance is, how it works, what it costs, and who it may suit. Plain-English guidance from a licensed professional, with a free needs analysis.",
          headline: "IUL, explained without the jargon.",
          answer:
               "Indexed universal life (IUL) is a type of permanent life insurance that pays a death benefit and builds cash value linked to the performance of a market index, without being invested directly in the market. Interest credited to the policy is subject to caps, participation rates and policy charges, so how it is structured and funded matters.",
          intro:
               "IUL is one of the newest forms of permanent life insurance, and one of the most misunderstood. The right answer depends on your needs analysis: your income, your family and your goals. We start there, not with a product.",
          help: [
               {
                    title: "Lifetime death benefit",
                    body: "A permanent policy is designed to last your lifetime, as long as it is properly funded, to leave a death benefit for the people you name.",
               },
               {
                    title: "Cash value with index-linked growth",
                    body: "Part of your premium can build cash value. Interest is credited based on an index such as the S&P 500, up to a cap and subject to a participation rate, with a floor so index declines do not directly reduce your credited interest.",
               },
               {
                    title: "Living benefits",
                    body: "Many IUL policies include accelerated death benefit riders that can pay while you are alive if you are diagnosed with a qualifying condition such as a stroke, heart attack or cancer, subject to policy terms.",
               },
               {
                    title: "Access while you are alive",
                    body: "You may be able to take policy loans or withdrawals from the cash value, for example to supplement retirement income, help with a child's education, or cover an emergency. Loans and withdrawals reduce the death benefit and cash value and can cause a policy to lapse if mishandled.",
               },
               {
                    title: "Tax treatment",
                    body: "Under current tax law, cash value generally grows tax-deferred and a death benefit is generally received income-tax-free by beneficiaries. Rules vary, so confirm your own situation with a tax professional.",
               },
               {
                    title: "Tailored, not one-size-fits-all",
                    body: "Because a higher death benefit usually means lower cash accumulation, the structure should be designed around your goal. We show you the trade-offs and the assumptions behind any illustration.",
               },
          ],
          scopeNote: {
               title: "Is IUL right for everyone?",
               body: "No. IUL is life insurance, not an investment. It has charges, caps and funding requirements, and projections are not guarantees. For some people simple term coverage is the better fit. Our job is to compare the options honestly, and we are not able to give tax or legal advice.",
          },
          steps: [
               {
                    title: "Free needs analysis",
                    body: "We look at your income, family, budget and goals so any recommendation starts from your needs.",
               },
               {
                    title: "Compare the options",
                    body: "We explain term and permanent choices side by side, including costs, caps and how the policy would need to be funded.",
               },
               {
                    title: "You decide, and we review yearly",
                    body: "Take your time. If you proceed, we review the policy with you at least once a year to keep it on track.",
               },
          ],
          bring: [
               "Your approximate monthly budget for coverage",
               "Any life insurance you already have, including through work",
               "Your main goal: family protection, retirement income, legacy, or education",
               "Basic health information for underwriting",
          ],
          faqs: [
               {
                    q: "What is indexed universal life insurance?",
                    a: "Indexed universal life (IUL) is permanent life insurance that provides a death benefit and builds cash value linked to a market index, without direct market investment. Credited interest is subject to caps, participation rates and policy charges.",
               },
               {
                    q: "How does an IUL policy credit interest?",
                    a: "Each period, the policy credits interest based on the change in an index, such as the S&P 500, up to a cap and multiplied by a participation rate. A floor, often 0%, means a drop in the index does not directly reduce credited interest, though policy charges still apply.",
               },
               {
                    q: "Is IUL an investment? Can I lose money?",
                    a: "IUL is life insurance, not an investment. Index declines do not directly reduce your cash value, but ongoing policy charges do, and a policy that is underfunded can lapse. That is why proper structuring and regular reviews matter.",
               },
               {
                    q: "What does an IUL policy cost?",
                    a: "The premium depends on your age, health, the death benefit and how much you fund toward cash value. Inside the policy there are charges, including the cost of insurance and administrative fees, which a good illustration will show.",
               },
               {
                    q: "Can I access the cash value?",
                    a: "Often yes, through policy loans or withdrawals, but they reduce the death benefit and cash value and can cause the policy to lapse or become taxable if mishandled. Please review the details with your agent and a tax professional first.",
               },
               {
                    q: "How is IUL different from term life insurance?",
                    a: "Term life covers a fixed period, such as 10 to 30 years, and has no cash value. IUL is permanent coverage designed to last your lifetime and can build cash value, which also means a higher premium for the same death benefit.",
               },
               {
                    q: "Is IUL right for me?",
                    a: "It can suit people who want lifetime coverage, can fund a policy consistently, and have a goal beyond a temporary death benefit. It is not right for everyone, which is why we begin with a needs analysis.",
               },
          ],
     },
     {
          slug: "mortgage-protection",
          name: "Mortgage Protection Insurance",
          metaTitle: "Mortgage Protection Life Insurance",
          metaDescription:
               "Protect your home and your family. Life insurance that can help pay off the mortgage if you die, with living benefits for qualifying illness. Free, no-obligation consultation.",
          headline: "Keep your family in their home.",
          answer:
               "Mortgage protection is life insurance that pays a death benefit to your family, who can use it to pay off or keep up with the mortgage if you pass away. Unlike lender-sold mortgage life insurance, a personal policy pays your chosen beneficiary, not the bank.",
          intro:
               "For most families the mortgage is the biggest monthly bill. If the main earner were gone, could the household keep up with it? A short needs analysis shows how much coverage fits your loan, your income and your budget.",
          help: [
               {
                    title: "Covers the mortgage",
                    body: "The death benefit can be used to pay off the loan or keep up payments so your family is not forced to sell or move.",
               },
               {
                    title: "Your family chooses how to use it",
                    body: "Because the benefit goes to your named beneficiary, they decide what to do. They can pay the mortgage, or cover other bills, education or living costs.",
               },
               {
                    title: "Living benefits",
                    body: "Many policies include accelerated death benefits that can pay while you are alive if you are diagnosed with a qualifying illness such as a stroke, heart attack or cancer, subject to policy terms.",
               },
               {
                    title: "Level coverage",
                    body: "Term policies keep the premium and the death benefit level for a fixed period, often matched to the length of your mortgage. A permanent option is available if you want lifetime coverage.",
               },
               {
                    title: "Whole-family needs",
                    body: "Every household member who contributes to the household income or caregiving can be considered, not only the main breadwinner.",
               },
               {
                    title: "Portable and personal",
                    body: "A personal policy stays with you if you move, refinance or change jobs, unlike group coverage through an employer.",
               },
          ],
          scopeNote: {
               title: "What mortgage protection is not",
               body: "Life insurance pays on death, and some policies pay for a qualifying illness. It does not cover job loss, and it is not the same as private mortgage insurance (PMI), which protects the lender. Disability and unemployment risks are covered by different products.",
          },
          steps: [
               {
                    title: "Share your numbers",
                    body: "Your mortgage balance, monthly payment, income and any existing coverage.",
               },
               {
                    title: "See your options",
                    body: "We show term and permanent choices, with the cost of each in plain English.",
               },
               {
                    title: "Apply and review yearly",
                    body: "If you proceed, we help with the application and check in each year, or after a refinance or new home.",
               },
          ],
          bring: [
               "Your latest mortgage statement",
               "Household income and monthly budget",
               "Any life insurance you already have, including through work",
               "Names of your beneficiaries",
          ],
          faqs: [
               {
                    q: "What is mortgage protection insurance?",
                    a: "Mortgage protection is a life insurance policy whose death benefit your family can use to pay off or keep up with the mortgage if you die. It is usually a term life policy, often with living benefits for qualifying illness.",
               },
               {
                    q: "How is it different from mortgage life insurance sold by my lender?",
                    a: "Lender-sold mortgage life insurance generally pays the lender and often shrinks as the loan balance falls. A personal policy pays your chosen beneficiary and typically keeps the same death benefit, so your family keeps control.",
               },
               {
                    q: "How much coverage do I need?",
                    a: "At a minimum the outstanding mortgage balance, plus other needs such as income replacement, children's education and final expenses. A needs analysis gives you a specific figure.",
               },
               {
                    q: "Does it cover me if I lose my job?",
                    a: "No. Life insurance pays on death, and some policies pay for a qualifying illness. Unemployment and disability are separate risks that need different coverage.",
               },
               {
                    q: "When is the best time to buy?",
                    a: "Usually when you buy a home or refinance, and as early as possible. Premiums are generally lowest when you are young and healthy.",
               },
               {
                    q: "Can I qualify if I have health conditions?",
                    a: "It depends on the condition and the carrier's underwriting. Several carriers have options for different health situations, so it is worth asking.",
               },
          ],
     },
];

export const getServicePage = (slug: string) =>
     SERVICE_PAGES.find((s) => s.slug === slug);

export const servicePageUrl = (s: ServicePage) =>
     `${SITE.url}/services/${s.slug}`;
