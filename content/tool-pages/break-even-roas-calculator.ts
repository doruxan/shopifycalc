import type { ToolPageContent } from './types'

export const breakEvenRoasCalculatorContent: ToolPageContent = {
  slug: 'shopify-break-even-roas-calculator',
  href: '/shopify-break-even-roas-calculator/',
  title: 'Shopify Break-even ROAS Calculator',
  description:
    'Calculate break-even ROAS from contribution margin so your ad targets reflect real fees, shipping, discounts, and returns.',
  primaryKeyword: 'break even roas shopify calculator',
  intro: [
    'Break-even ROAS is the ROAS you need to avoid losing money on ad-driven orders. It’s not a KPI to “optimize”; it’s a constraint created by your unit economics.',
    'This calculator helps you compute a realistic break-even ROAS using the cost stack that actually shows up in Shopify businesses: fees, shipping subsidy, discounts, and returns.',
  ],
  sections: [
    {
      heading: 'What this tool is',
      paragraphs: [
        'The Break-even ROAS Calculator estimates the minimum ROAS required for an order (or a customer) to cover acquisition cost based on contribution margin.',
        'Use it to set ROAS guardrails, evaluate promotions that reduce margin, and understand how changes like higher shipping costs affect ad viability.',
      ],
    },
    {
      heading: 'How it works',
      paragraphs: [
        'You enter an AOV and your contribution margin drivers (COGS, fees, shipping subsidy, fulfillment, and optional expected returns). The tool computes contribution profit per order.',
        'Break-even ROAS is then computed as revenue divided by allowable ad spend. If contribution profit is low, break-even ROAS rises.',
      ],
    },
    {
      heading: 'Calculations / logic',
      paragraphs: [
        'A simple planning relationship is: break-even ROAS ≈ 1 ÷ contribution margin %. Lower margin means higher required ROAS.',
      ],
      bullets: [
        'Contribution profit per order: net revenue − variable costs',
        'Allowable ad spend at break-even: contribution profit (order-based) or expected customer profit (LTV-based)',
        'Break-even ROAS: revenue ÷ allowable ad spend',
      ],
    },
    {
      heading: 'Practical examples',
      paragraphs: [
        'Example 1 (discounts): A 15% discount reduces revenue and usually raises break-even ROAS immediately. If you don’t adjust targets, a “winning” campaign can become unprofitable.',
        'Example 2 (shipping cost increase): If carrier rates rise, contribution margin drops and break-even ROAS increases. This is why some stores see ad performance “mysteriously” deteriorate even when creative and targeting are unchanged.',
        'Example 3 (returns): If return rates drift up, break-even ROAS rises. Returns often explain why month-end profitability disagrees with platform-reported ROAS.',
      ],
    },
    {
      heading: 'Common mistakes',
      bullets: [
        'Using gross margin instead of contribution margin (fees and shipping matter).',
        'Ignoring fixed processing fees at low AOV.',
        'Treating customer LTV as guaranteed and scaling on optimistic retention.',
        'Not adding a buffer for volatility (CPM spikes, conversion swings, refunds).',
      ],
      paragraphs: [],
    },
    {
      heading: 'Advanced considerations',
      paragraphs: [
        'If your business relies on repeat purchases, compute two ROAS numbers: order break-even (first order only) and customer break-even (LTV-based). Keep them separate.',
        'Pair ROAS targets with payback period. A profitable business with slow payback can still fail if it can’t finance growth.',
      ],
    },
  ],
  faqs: [
    {
      question: 'What is a “good” break-even ROAS for Shopify?',
      answer:
        'There isn’t a universal number. It depends on your contribution margin. Higher-margin businesses can break even at lower ROAS; low-margin businesses require higher ROAS.',
    },
    {
      question: 'Why is my break-even ROAS higher than the ROAS I can achieve?',
      answer:
        'That usually means your unit economics don’t support scaling that channel at your current offer. Improve AOV, margin, or conversion rate; reduce shipping subsidy or fees; or lean more on retention.',
    },
    {
      question: 'Should I set my target ROAS equal to break-even ROAS?',
      answer:
        'No—use break-even as the floor. Add a buffer for normal variability and to cover overhead. The right buffer depends on your business risk tolerance.',
    },
  ],
  relatedTools: [
    { href: '/shopify-profit-calculator/', name: 'Shopify Profit Calculator' },
    { href: '/shopify-fees-calculator/', name: 'Shopify Fees Calculator' },
    { href: '/shopify-ltv-cac-calculator/', name: 'LTV/CAC Calculator' },
    { href: '/shopify-return-refund-impact-calculator/', name: 'Return & Refund Impact Calculator' },
  ],
}



