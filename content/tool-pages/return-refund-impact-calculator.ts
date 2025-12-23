import type { ToolPageContent } from './types'

export const returnRefundImpactCalculatorContent: ToolPageContent = {
  slug: 'shopify-return-refund-impact-calculator',
  href: '/shopify-return-refund-impact-calculator/',
  title: 'Shopify Return & Refund Impact Calculator',
  description:
    'Quantify how returns and refunds affect contribution margin, break-even ROAS, and pricing decisions using expected-value math.',
  primaryKeyword: 'return refund impact calculator shopify',
  intro: [
    'Returns and refunds don’t just “hurt revenue.” They change your unit economics: realized margin, allowable CAC, and cash flow.',
    'This calculator helps you model return/refund impact as an expected cost per order so you can make decisions before month-end surprises.',
  ],
  sections: [
    {
      heading: 'What this tool is',
      paragraphs: [
        'The Return & Refund Impact Calculator estimates the expected cost of returns and refunds per order based on return rate, refund behavior, shipping policy, and recovery rate.',
        'Use it to set pricing, evaluate free-returns policies, and adjust ROAS/CPA targets when return rates drift.',
      ],
    },
    {
      heading: 'How it works',
      paragraphs: [
        'You enter an order value and margin inputs, then specify return rate and the average cost of a return event (return shipping, processing, write-off or resale discount).',
        'The tool computes expected return cost per order and shows how it reduces contribution profit and increases break-even ROAS.',
      ],
    },
    {
      heading: 'Calculations / logic',
      paragraphs: ['The key is expected value: return costs are predictable at scale.'],
      bullets: [
        'Expected return cost per order: returnRate × averageReturnEventCost',
        'Average return event cost can include: label, processing labor, outbound shipping subsidy not recovered, and inventory value not recovered',
        'Adjusted contribution profit: contributionProfit − expectedReturnCostPerOrder',
      ],
    },
    {
      heading: 'Practical examples',
      paragraphs: [
        'Example 1 (policy change): Free returns can increase conversion, but the cost must be funded by higher margin or higher AOV. Model both before changing policy.',
        'Example 2 (recovery rate): Improving recovery (reselling returned items) can improve profit more than reducing return rate slightly.',
        'Example 3 (ad scaling): A channel can look fine weekly but be unprofitable monthly if refunds cluster later. Expected value modeling prevents that mismatch.',
      ],
    },
    {
      heading: 'Common mistakes',
      bullets: [
        'Ignoring recovery rate and assuming returned inventory is “fully recovered.”',
        'Modeling returns only as revenue loss and forgetting shipping/processing costs.',
        'Not updating targets when return rates change by season or product mix.',
        'Treating exchanges as “free” when they still create shipping and handling costs.',
      ],
      paragraphs: [],
    },
    {
      heading: 'Advanced considerations',
      paragraphs: [
        'If you have meaningful chargebacks, model them separately: disputes include extra fees and higher risk.',
        'For apparel and fit-sensitive categories, invest in mismatch reduction (sizing info, imagery, copy accuracy). The best return “optimization” is fewer preventable returns.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Should I model returns as a percent of revenue or per-order cost?',
      answer:
        'Per-order expected cost is usually more operational. You can compute it from percent rates, but expressing it as dollars per order makes it easier to compare against margin and allowable CAC.',
    },
    {
      question: 'What is a “recovery rate” for returns?',
      answer:
        'Recovery rate is how much value you recover from a returned item after resale or restocking. If you can’t resell, recovery rate is low and returns are much more expensive.',
    },
    {
      question: 'How do returns affect break-even ROAS?',
      answer:
        'Returns reduce realized contribution margin. Lower contribution margin means higher required break-even ROAS. Even modest changes in return rate can move ROAS targets materially.',
    },
  ],
  relatedTools: [
    { href: '/shopify-profit-calculator/', name: 'Shopify Profit Calculator' },
    { href: '/shopify-break-even-roas-calculator/', name: 'Break-even ROAS Calculator' },
    { href: '/shopify-fees-calculator/', name: 'Shopify Fees Calculator' },
  ],
}



