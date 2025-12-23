import { ToolLayout } from '@/components/layout/ToolLayout'
import { ToolPageIntro } from '@/components/content/ToolPageIntro'
import { ToolPageLongform } from '@/components/content/ToolPageLongform'
import { ProfitCalculator } from '@/components/tools/ProfitCalculator'
import { profitCalculatorContent } from '@/content/tool-pages/profit-calculator'
import { generateBreadcrumbSchema, generateFAQSchema, generateSoftwareAppSchema } from '@/lib/seo/schemas'

const content = profitCalculatorContent

export const metadata = {
  title: content.title,
  description: content.description,
}

export default function ShopifyProfitCalculatorPage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://shopifytoolshub.com'
  const schemas = [
    generateSoftwareAppSchema(content, siteUrl),
    generateFAQSchema(content.faqs),
    generateBreadcrumbSchema(
      [
        { name: 'Tools', url: '/shopify-tools/' },
        { name: content.title, url: content.href },
      ],
      siteUrl
    ),
  ]

  return (
    <ToolLayout
      breadcrumbs={[
        { name: 'Tools', url: '/shopify-tools/' },
        { name: content.title, url: content.href },
      ]}
      schemas={schemas}
    >
      <ToolPageIntro content={content} />
      <ProfitCalculator />
      <div className="mt-10" />
      <ToolPageLongform content={content} />
    </ToolLayout>
  )
}


