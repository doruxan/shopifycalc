import type { ToolPageContent } from './types'

export const profitCalculatorContent: ToolPageContent = {
  slug: 'shopify-profit-calculator',
  href: '/shopify-profit-calculator/',
  title: 'Shopify Profit Calculator',
  description:
    'Calculate per-order profit using contribution margin: fees, shipping, discounts, returns, and ad cost included.',
  primaryKeyword: 'shopify profit calculator',
  intro: [
    'Shopify profit is rarely “price minus COGS.” In real stores, profit is shaped by payment fees, shipping subsidies, discounts, return rates, and acquisition cost. If you ignore any of those, you’ll set pricing and ad targets that don’t survive month-end.',
    'This calculator is designed for operational decisions: setting a price floor, evaluating a promotion, deciding whether an ad channel is scalable, and stress-testing changes like higher shipping costs or higher return rates.',
  ],
  sections: [
    {
      heading: 'What this tool is',
      paragraphs: [
        'The Shopify Profit Calculator estimates profit per order based on your variable cost stack. It focuses on contribution margin: the profit available after variable costs, before fixed overhead like salaries, software subscriptions, rent, and agency retainers.',
        'Contribution margin is the right profit view for pricing and advertising decisions because it tells you what you can spend to acquire an order (or customer) without losing money.',
      ],
    },
    {
      heading: 'How it works',
      paragraphs: [
        'You enter the order’s revenue inputs (product price, discounts, shipping charged) and cost inputs (COGS, payment fees, transaction fees if applicable, packaging/fulfillment, shipping cost, and optional ad spend).',
        'The calculator computes net revenue, subtracts variable costs, and shows profit and margin. You can change one input at a time to see which lever actually moves profitability.',
      ],
    },
    {
      heading: 'Calculations / logic',
      paragraphs: [
        'The core idea is: profit = net revenue − variable costs.',
        'Net revenue is what you keep after discounts and refunds are considered. Variable costs include COGS, payment fees (percent + fixed), shipping subsidies, and expected return costs if you model them as an expected-value expense.',
      ],
      bullets: [
        'Net revenue: (items + shipping charged) − discounts − expected refunds',
        'Payment fees: percentFee × netRevenue + fixedFee',
        'Contribution profit: netRevenue − COGS − fulfillment − shippingCost − paymentFees − transactionFees − expectedReturnCost − adSpend',
        'Contribution margin %: contributionProfit ÷ netRevenue',
      ],
    },
    {
      heading: 'Practical examples',
      paragraphs: [
        'Example 1 (promotion test): A 15% discount might look fine until you include that it also reduces the dollar base you use to pay fixed processing fees and shipping subsidy. In low AOV stores, discounts can push contribution margin negative quickly.',
        'Example 2 (AOV lift): If you add a 2-pack bundle, the fixed fee becomes a smaller percent of the order, and shipping is spread across more revenue. That usually increases contribution margin, even if COGS scales linearly.',
        'Example 3 (returns reality): A 10% return rate with a low recovery rate can erase most of your margin. Modeling returns as an expected cost prevents “surprise losses” at month-end.',
      ],
    },
    {
      heading: 'Common mistakes',
      paragraphs: ['Most profit models fail because they omit one of the major cost centers.'],
      bullets: [
        'Using one flat fee percentage and ignoring the fixed fee component (hurts low AOV).',
        'Treating free shipping as “marketing” and not a real cost in the order.',
        'Ignoring return/refund rates or assuming full recovery on returned inventory.',
        'Using list price instead of actual paid price after discounts and shipping promos.',
        'Mixing first-order profit decisions with overhead accounting (different purposes).',
      ],
    },
    {
      heading: 'Advanced considerations',
      paragraphs: [
        'If you scale paid ads, pair contribution profit with payback period. A store can be profitable and still run out of cash if payback is slow.',
        'For subscription or repeat purchase businesses, you can compute first-order contribution profit and then layer in expected future profit to understand customer economics. Keep those views separate so you don’t scale on optimistic retention assumptions.',
      ],
    },
  ],
  faqs: [
    {
      question: 'What is the difference between gross margin and contribution margin?',
      answer:
        'Gross margin usually means revenue minus COGS. Contribution margin goes further by subtracting all variable costs tied to an order (fees, shipping subsidy, fulfillment variable costs, expected returns). Contribution margin is more useful for pricing and ad decisions.',
    },
    {
      question: 'Should I include overhead (salaries, apps, rent) in profit per order?',
      answer:
        'Not for day-to-day pricing and ad decisions. Overhead is real, but it’s best handled separately as a monthly target that contribution profit needs to cover. Mixing them into per-order calculations can hide which variable lever is actually driving outcomes.',
    },
    {
      question: 'How do I model returns if my return rate changes seasonally?',
      answer:
        'Use a conservative expected return rate for planning (or model two scenarios). If you see seasonal swings, set pricing and ROAS targets using the worse period so you don’t get caught when the return rate rises.',
    },
  ],
  relatedTools: [
    { href: '/shopify-fees-calculator/', name: 'Shopify Fees Calculator' },
    { href: '/shopify-break-even-roas-calculator/', name: 'Break-even ROAS Calculator' },
    { href: '/shopify-return-refund-impact-calculator/', name: 'Return & Refund Impact Calculator' },
    { href: '/shopify-bundle-pricing-calculator/', name: 'Bundle Pricing Calculator' },
    { href: '/shopify-ltv-cac-calculator/', name: 'LTV/CAC Calculator' },
  ],
}



