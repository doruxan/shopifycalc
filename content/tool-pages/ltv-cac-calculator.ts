import type { ToolPageContent } from './types'

export const ltvCacCalculatorContent: ToolPageContent = {
  slug: 'shopify-ltv-cac-calculator',
  href: '/shopify-ltv-cac-calculator/',
  title: 'Shopify LTV/CAC Calculator',
  description:
    'Model LTV, CAC, ratio, and payback period using conservative retention assumptions and profit (not just revenue).',
  primaryKeyword: 'ltv cac calculator shopify',
  intro: [
    'LTV/CAC is only useful when it reflects reality: contribution margin, retention, and cash timing. A high LTV/CAC ratio can still be dangerous if payback is slow.',
    'This calculator helps you model customer economics with a practical lens: conservative cohorts, profit-based LTV, and explicit payback.',
  ],
  sections: [
    {
      heading: 'What this tool is',
      paragraphs: [
        'The LTV/CAC Calculator estimates lifetime value (LTV), customer acquisition cost (CAC), the LTV:CAC ratio, and payback period.',
        'Use it to set acquisition targets, decide whether to scale spend, and understand how retention and margin affect what you can afford to pay for a customer.',
      ],
    },
    {
      heading: 'How it works',
      paragraphs: [
        'You enter CAC, average order value, purchase frequency, expected customer lifespan, and margin assumptions. The calculator can compute revenue LTV and profit LTV (recommended).',
        'Payback period is computed by estimating how quickly profit accumulates relative to CAC. Faster payback generally means lower risk and easier scaling.',
      ],
    },
    {
      heading: 'Calculations / logic',
      paragraphs: [
        'A practical model uses: LTV = AOV × purchase frequency × customer lifespan. For planning, profit LTV is more actionable than revenue LTV.',
      ],
      bullets: [
        'Revenue LTV: AOV × purchases per customer over lifespan',
        'Profit LTV: revenue LTV × contribution margin % (or gross margin % if that’s all you have)',
        'LTV:CAC ratio: profit LTV ÷ CAC',
        'Payback: time to accumulate profit equal to CAC',
      ],
    },
    {
      heading: 'Practical examples',
      paragraphs: [
        'Example 1 (paid scale): If you can’t reach a payback period your cash flow can tolerate, scaling spend increases risk even if the ratio looks fine.',
        'Example 2 (retention sensitivity): Small changes in repeat purchase rate can change LTV massively. Model conservative and optimistic scenarios, then operate on the conservative one.',
        'Example 3 (margin improvements): Improving contribution margin often improves LTV as much as retention does, and it improves payback immediately.',
      ],
    },
    {
      heading: 'Common mistakes',
      bullets: [
        'Using revenue LTV as if it were profit (inflates affordability).',
        'Assuming long customer lifespan without cohort evidence.',
        'Ignoring returns/refunds and shipping subsidy (reduces realized profit).',
        'Focusing only on LTV:CAC and ignoring payback period.',
      ],
      paragraphs: [],
    },
    {
      heading: 'Advanced considerations',
      paragraphs: [
        'Blended CAC is often more reliable than platform-reported CAC when attribution is noisy. Use a consistent method and track it over time.',
        'If your business uses heavy discounts to drive repeats, adjust margin assumptions accordingly. Repeat purchases that require discounts are not “free” retention.',
      ],
    },
  ],
  faqs: [
    {
      question: 'What LTV:CAC ratio should I target?',
      answer:
        'It depends on your risk tolerance and payback. Many operators aim for 2–4x profit LTV:CAC, but payback period often matters more than the ratio alone.',
    },
    {
      question: 'Should I use gross margin or contribution margin for profit LTV?',
      answer:
        'Contribution margin is better because it accounts for fees, shipping, and variable fulfillment costs. If you only have gross margin, start there but treat results as optimistic until you refine.',
    },
    {
      question: 'Why does my payback look bad even when ROAS is “good”?',
      answer:
        'Because ROAS is revenue-based and payback is profit-and-time based. Fees, shipping, returns, and slow repeat purchases can all make payback worse than ROAS suggests.',
    },
  ],
  relatedTools: [
    { href: '/shopify-profit-calculator/', name: 'Shopify Profit Calculator' },
    { href: '/shopify-break-even-roas-calculator/', name: 'Break-even ROAS Calculator' },
    { href: '/shopify-return-refund-impact-calculator/', name: 'Return & Refund Impact Calculator' },
  ],
}



