import { ToolCard } from '@/components/layout/ToolCard'

const CALCULATORS = [
  {
    title: 'Shopify Profit Calculator',
    description: 'Calculate per-order profit, contribution margin, and break-even revenue with detailed cost breakdowns.',
    href: '/shopify-profit-calculator/',
    category: 'calculator' as const,
    icon: '💰'
  },
  {
    title: 'Shopify Fees Calculator',
    description: 'Estimate processing fees, transaction fees, and effective rates across all Shopify plans.',
    href: '/shopify-fees-calculator/',
    category: 'calculator' as const,
    icon: '💳'
  },
  {
    title: 'Bundle Pricing Calculator',
    description: 'Optimize bundle pricing with margin analysis, discount calculations, and profit per unit metrics.',
    href: '/shopify-bundle-pricing-calculator/',
    category: 'calculator' as const,
    icon: '📦'
  },
  {
    title: 'Break-even ROAS Calculator',
    description: 'Determine target ROAS, max CPA, and contribution margin for profitable ad campaigns.',
    href: '/shopify-break-even-roas-calculator/',
    category: 'calculator' as const,
    icon: '📈'
  },
  {
    title: 'LTV/CAC Calculator',
    description: 'Measure customer lifetime value, acquisition cost ratio, and payback period for sustainable growth.',
    href: '/shopify-ltv-cac-calculator/',
    category: 'calculator' as const,
    icon: '📊'
  },
  {
    title: 'Return & Refund Impact Calculator',
    description: 'Quantify the financial impact of returns, refunds, and recovery rates on your bottom line.',
    href: '/shopify-return-refund-impact-calculator/',
    category: 'calculator' as const,
    icon: '↩️'
  }
]

const GENERATORS = [
  {
    title: 'Invoice Generator',
    description: 'Create professional invoices with line items, tax calculations, and export to PDF or JSON.',
    href: '/shopify-invoice-generator/',
    category: 'generator' as const,
    icon: '📄'
  }
]

const UTILITIES = [
  {
    title: 'Speed Checklist',
    description: 'Interactive checklist to optimize Shopify store speed with actionable tasks and progress tracking.',
    href: '/shopify-speed-checklist/',
    category: 'utility' as const,
    icon: '⚡'
  }
]

export const metadata = {
  title: 'Shopify Tools - Free Calculators, Generators & Utilities',
  description: 'Complete collection of free Shopify tools including profit calculators, fee estimators, name generators, and optimization utilities for store operators.',
}

export default function ShopifyToolsHubPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900">Shopify Tools</h1>
        <p className="mt-4 text-xl text-gray-700 max-w-3xl">
          Professional calculators, generators, and utilities designed for Shopify store operators. 
          All tools are free, require no signup, and run entirely in your browser.
        </p>
      </div>

      {/* Calculators */}
      <section className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Calculators</h2>
          <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
            {CALCULATORS.length} tools
          </span>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CALCULATORS.map((tool) => (
            <ToolCard key={tool.href} {...tool} />
          ))}
        </div>
      </section>

      {/* Generators */}
      <section className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Generators</h2>
          <span className="px-3 py-1 bg-success-100 text-success-700 rounded-full text-sm font-medium">
            {GENERATORS.length} tools
          </span>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GENERATORS.map((tool) => (
            <ToolCard key={tool.href} {...tool} />
          ))}
        </div>
      </section>

      {/* Utilities */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Utilities</h2>
          <span className="px-3 py-1 bg-warning-100 text-warning-700 rounded-full text-sm font-medium">
            {UTILITIES.length} tools
          </span>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {UTILITIES.map((tool) => (
            <ToolCard key={tool.href} {...tool} />
          ))}
        </div>
      </section>
    </div>
  )
}


