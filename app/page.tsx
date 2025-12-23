import Link from 'next/link'
import { ToolCard } from '@/components/layout/ToolCard'
import { Button } from '@/components/shared/Button'

const FEATURED_TOOLS = [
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
    title: 'LTV/CAC Calculator',
    description: 'Measure customer lifetime value, acquisition cost ratio, and payback period for sustainable growth.',
    href: '/shopify-ltv-cac-calculator/',
    category: 'calculator' as const,
    icon: '📊'
  },
  {
    title: 'Invoice Generator',
    description: 'Create professional invoices with line items, tax calculations, and export to PDF or JSON.',
    href: '/shopify-invoice-generator/',
    category: 'generator' as const,
    icon: '📄'
  }
]

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Free Shopify Tools for Store Operators
            </h1>
            <p className="mt-6 text-xl text-gray-700">
              Professional calculators, generators, and utilities to help you price products, 
              analyze profitability, and optimize your Shopify store—no signup required.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/shopify-tools/">
                <Button size="lg">Browse All Tools</Button>
              </Link>
              <Link href="/blog/">
                <Button variant="secondary" size="lg">Read Guides</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tools */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Featured Tools</h2>
            <p className="mt-2 text-gray-600">Most popular calculators and generators</p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_TOOLS.map((tool) => (
            <ToolCard key={tool.href} {...tool} />
          ))}
        </div>
        
        <div className="mt-8 text-center">
          <Link href="/shopify-tools/">
            <Button variant="secondary">View All 8 Tools →</Button>
          </Link>
        </div>
      </section>

      {/* Value Props */}
      <section className="bg-gray-50 border-y border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-3xl mb-3">🎯</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Built for Operators</h3>
              <p className="text-gray-600">
                No fluff, no upsells. Just practical tools designed for real Shopify store owners and managers.
              </p>
            </div>
            <div>
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Instant Results</h3>
              <p className="text-gray-600">
                All calculations run client-side. No account needed, no data stored, no waiting.
              </p>
            </div>
            <div>
              <div className="text-3xl mb-3">📈</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Export & Share</h3>
              <p className="text-gray-600">
                Download results as CSV, JSON, or PDF. Share calculations via URL with your team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-900">Ready to optimize your Shopify store?</h2>
        <p className="mt-4 text-lg text-gray-600">
          Start with our profit calculator to understand your true margins, or explore all tools.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/shopify-profit-calculator/">
            <Button size="lg">Calculate Profit</Button>
          </Link>
          <Link href="/shopify-tools/">
            <Button variant="secondary" size="lg">Explore All Tools</Button>
          </Link>
        </div>
      </section>
    </div>
  )
}


