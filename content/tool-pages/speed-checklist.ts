import type { ToolPageContent } from './types'

export const speedChecklistContent: ToolPageContent = {
  slug: 'shopify-speed-checklist',
  href: '/shopify-speed-checklist/',
  title: 'Shopify Speed Checklist',
  description:
    'Work through the common causes of slow Shopify storefronts: theme bloat, app scripts, image weight, and Core Web Vitals.',
  primaryKeyword: 'shopify speed checklist',
  intro: [
    'Shopify speed issues usually come from accumulated weight: scripts, images, fonts, and theme features that never got removed. The fastest path is triage, not guesswork.',
    'This checklist helps you identify the highest-impact fixes and avoid the most common “speed work” traps that waste weeks.',
  ],
  sections: [
    {
      heading: 'What this tool is',
      paragraphs: [
        'The Shopify Speed Checklist is a structured set of checks focused on real-world causes of slow performance on Shopify storefronts.',
        'It’s not a benchmark score tool. It’s an execution tool: identify what to fix, document what you changed, and confirm improvement.',
      ],
    },
    {
      heading: 'How it works',
      paragraphs: [
        'You run the checklist on representative pages: home, collection, product, and cart. For each, you check images, scripts, fonts, and layout stability.',
        'The output is a prioritized set of actions: what to remove, what to defer, and what to optimize first.',
      ],
    },
    {
      heading: 'Calculations / logic',
      paragraphs: [
        'The “logic” is priority-based: fix the biggest bottlenecks before fine-tuning. Core Web Vitals provide the measurement targets.',
      ],
      bullets: [
        'LCP (largest contentful paint): usually large images, fonts, or slow server responses.',
        'INP (interaction to next paint): usually heavy JavaScript and long main-thread tasks.',
        'CLS (cumulative layout shift): usually missing dimensions, late-loading widgets, and font swaps.',
        'High-impact order: images/scripts → layout stability → interaction performance → polish.',
      ],
    },
    {
      heading: 'Practical examples',
      paragraphs: [
        'Example 1 (image-driven LCP): Your hero image is 3000px wide and loads uncompressed. Resize and compress for the largest breakpoint, and ensure it’s not blocked by render-delaying scripts.',
        'Example 2 (script-heavy INP): Variant selectors lag on mobile because multiple apps attach listeners. Remove unused app scripts and stop loading non-essential scripts site-wide.',
        'Example 3 (CLS): A review widget loads late and pushes content down. Reserve space with a container of stable height and ensure images have width/height.',
      ],
    },
    {
      heading: 'Common mistakes',
      bullets: [
        'Measuring only on desktop (mobile often tells the truth).',
        'Changing ten things at once (you can’t attribute improvement).',
        'Keeping every app script “just in case.”',
        'Ignoring CLS because the site “looks fine” on fast devices.',
      ],
      paragraphs: [],
    },
    {
      heading: 'Advanced considerations',
      paragraphs: [
        'Audit “global” loads. Many themes and apps load assets on every page. If a script is only needed on product pages, load it only there.',
        'Keep a regression checklist. Speed often degrades slowly as new apps and sections are added. A repeatable checklist helps you catch issues early.',
      ],
    },
  ],
  faqs: [
    {
      question: 'What is the fastest Shopify speed win?',
      answer:
        'Usually reducing the weight and priority of above-the-fold images and removing unnecessary third-party scripts. Those two changes often improve LCP and INP quickly.',
    },
    {
      question: 'Do I need a perfect Lighthouse score?',
      answer:
        'No. You need a fast, stable experience on real devices. Use scores as a signal, but prioritize conversion-critical pages and real-user experience.',
    },
    {
      question: 'Why did my site get slower after installing apps?',
      answer:
        'Many apps inject JavaScript globally. Each script competes for main-thread time, blocks rendering, and can introduce layout shifts. The fix is to remove, defer, or limit scripts to the pages that need them.',
    },
  ],
  relatedTools: [
    { href: '/shopify-theme-detector/', name: 'Shopify Theme Detector' },
    { href: '/shopify-product-description-generator/', name: 'Product Description Generator' },
    { href: '/shopify-tools/', name: 'Shopify Tools Hub' },
  ],
}



