import type { ToolPageContent } from './types'

export const feesCalculatorContent: ToolPageContent = {
  slug: 'shopify-fees-calculator',
  href: '/shopify-fees-calculator/',
  title: 'Shopify Fees Calculator',
  description:
    'Estimate Shopify-related per-order fees and your effective fee rate at different AOVs and fee stacks.',
  primaryKeyword: 'shopify fees calculator',
  intro: [
    '“Shopify fees” aren’t one percentage. Real per-order fees usually include payment processing (percent + fixed), and sometimes a separate transaction fee if you use a third-party gateway.',
    'This calculator helps you model the fee stack accurately so you can set pricing, discounts, and CPA limits using a fee rate that matches your actual AOV.',
  ],
  sections: [
    {
      heading: 'What this tool is',
      paragraphs: [
        'The Shopify Fees Calculator estimates the fees taken from an order based on your fee structure. It highlights the difference between percent-based fees and fixed fees (which matter a lot at low AOV).',
        'The output you should care about is the effective fee rate: total fees divided by revenue. That number is what belongs in profit and ROAS models.',
      ],
    },
    {
      heading: 'How it works',
      paragraphs: [
        'You enter an order amount (or AOV), then enter payment processing fees as a percent and a fixed amount. If you use a third-party gateway, you can also include Shopify transaction fees.',
        'The calculator outputs total fees and effective fee rate. You can compare multiple AOVs to see how the fixed fee changes your real percent cost.',
      ],
    },
    {
      heading: 'Calculations / logic',
      paragraphs: ['Fees are straightforward once you separate percent and fixed components.'],
      bullets: [
        'Processing fee: (percentFee × orderAmount) + fixedFee',
        'Transaction fee (if applicable): transactionPercent × orderAmount',
        'Total fees: processing fee + transaction fee',
        'Effective fee rate: total fees ÷ orderAmount',
      ],
    },
    {
      heading: 'Practical examples',
      paragraphs: [
        'Example 1 (low AOV): On a $25 order, a $0.30 fixed fee is 1.2% before the percent fee. That can push fee rate far above what you expected from the headline percent alone.',
        'Example 2 (bundle): If you bundle to $75 AOV, the fixed fee becomes 0.4% and your effective fee rate drops—even if the percent fee is unchanged.',
        'Example 3 (gateway decision): Adding a transaction fee on top of processing can materially raise your break-even ROAS. Model it before switching gateways.',
      ],
    },
    {
      heading: 'Common mistakes',
      bullets: [
        'Using a single fee percentage and ignoring fixed fees (especially for low AOV).',
        'Forgetting transaction fees when not using Shopify Payments.',
        'Calculating fees on list price instead of paid price after discount.',
        'Ignoring currency/international fees when cross-border orders are meaningful.',
      ],
      paragraphs: [],
    },
    {
      heading: 'Advanced considerations',
      paragraphs: [
        'If you have multiple payment methods with different fee rates, model an average based on payment mix (card vs wallets vs local methods).',
        'If you want a more complete view, combine fee outputs with shipping subsidy and returns to compute contribution margin.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Why does my effective fee rate change with AOV?',
      answer:
        'Because most processors charge a fixed fee per transaction. That fixed amount is a larger percent of revenue on small orders and a smaller percent on larger orders.',
    },
    {
      question: 'Which fee number should I use for pricing decisions?',
      answer:
        'Use the effective fee rate at your real AOV (or the AOV you want after promotions). That’s the rate that will show up in actual profit.',
    },
    {
      question: 'Do Shopify plan fees belong in per-order fee calculations?',
      answer:
        'Plan fees are fixed overhead, not per-order fees. You can allocate them per order for planning, but keep that separate from variable fee calculations.',
    },
  ],
  relatedTools: [
    { href: '/shopify-profit-calculator/', name: 'Shopify Profit Calculator' },
    { href: '/shopify-break-even-roas-calculator/', name: 'Break-even ROAS Calculator' },
    { href: '/shopify-bundle-pricing-calculator/', name: 'Bundle Pricing Calculator' },
  ],
}



