import type { ToolPageContent } from './types'

export const bundlePricingCalculatorContent: ToolPageContent = {
  slug: 'shopify-bundle-pricing-calculator',
  href: '/shopify-bundle-pricing-calculator/',
  title: 'Shopify Bundle Pricing Calculator',
  description:
    'Price bundles and multipacks using contribution margin so higher AOV doesn’t come with hidden losses.',
  primaryKeyword: 'shopify bundle pricing calculator',
  intro: [
    'Bundles can lift AOV and stabilize paid acquisition, but they also change your cost structure. Packaging, shipping tiers, fixed processing fees, and return handling can make a “great deal” unprofitable.',
    'This calculator helps you price bundles from the margin target backwards, so your bundle offer is operationally safe and scalable.',
  ],
  sections: [
    {
      heading: 'What this tool is',
      paragraphs: [
        'The Bundle Pricing Calculator estimates bundle profitability based on item costs, fee stack, fulfillment/shipping costs, and your desired contribution margin.',
        'It’s meant for offer design: choosing discount ladders, deciding whether a 2-pack or 3-pack is viable, and understanding when “free shipping” breaks the math.',
      ],
    },
    {
      heading: 'How it works',
      paragraphs: [
        'You enter the bundle composition (items and quantities), their costs, and the selling price you’re considering. Then you include variable costs that change with bundle size: packaging, shipping tier, and fees.',
        'The calculator shows contribution profit and margin. You can compare bundle sizes or discounts to see which offers are actually safe.',
      ],
    },
    {
      heading: 'Calculations / logic',
      paragraphs: [
        'Bundle profit uses the same contribution margin idea as per-order profit, but with bundle-specific costs.',
      ],
      bullets: [
        'Bundle COGS: sum(itemCost × quantity) + bundleSpecificCosts',
        'Net revenue: bundle price + shipping charged − discounts',
        'Fees: percent × net revenue + fixed fee (plus transaction fee if applicable)',
        'Contribution profit: net revenue − COGS − fulfillment − shippingCost − fees − expectedReturnCost',
      ],
    },
    {
      heading: 'Practical examples',
      paragraphs: [
        'Example 1 (discount ladder): A 2-pack might only support a 5% discount because shipping pushes you into a larger box. A 3-pack might support a bigger discount if the box size doesn’t change again.',
        'Example 2 (free shipping): Offering free shipping on bundles can work if AOV rises enough to cover the subsidy. If it forces dimensional weight into a more expensive tier, free shipping becomes a margin trap.',
        'Example 3 (paid ads): If bundles lift AOV but reduce conversion, your CPA can rise. Use scenario thinking: compare “bundle converts at X%” vs “single converts at Y%.”',
      ],
    },
    {
      heading: 'Common mistakes',
      bullets: [
        'Applying a flat discount to list price without checking shipping tier changes.',
        'Ignoring fixed processing fees (bundles often help here, but you still need to model it).',
        'Using average shipping cost instead of bundle-specific shipping cost.',
        'Assuming returns behave the same for bundles (partial returns and support load change).',
      ],
      paragraphs: [],
    },
    {
      heading: 'Advanced considerations',
      paragraphs: [
        'For variety packs, inventory constraints can create “bundle out of stock” situations even when singles are in stock. Consider how bundles consume SKUs and whether you need inventory rules.',
        'If you pre-kit bundles, include labor, storage, and error rates. Pre-kitting can reduce pick time but introduces its own cost profile.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Should bundles always be cheaper than buying singles?',
      answer:
        'Not always. Bundles can be positioned as convenience or “best value,” but your pricing should reflect real cost changes. If a bundle increases shipping cost materially, a smaller discount may be the only safe choice.',
    },
    {
      question: 'Why do bundles sometimes reduce profit even when AOV increases?',
      answer:
        'Because bundle size can force higher shipping tiers, bigger packaging, and higher return complexity. AOV is only helpful when the added revenue is larger than the added variable cost.',
    },
    {
      question: 'How do I choose a bundle discount ladder?',
      answer:
        'Start from your margin target and compute the maximum discount that still preserves contribution margin for each bundle size. Then choose the ladder that encourages the behavior you want (2-pack vs 3-pack) without training customers to avoid singles.',
    },
  ],
  relatedTools: [
    { href: '/shopify-profit-calculator/', name: 'Shopify Profit Calculator' },
    { href: '/shopify-fees-calculator/', name: 'Shopify Fees Calculator' },
    { href: '/shopify-break-even-roas-calculator/', name: 'Break-even ROAS Calculator' },
  ],
}



