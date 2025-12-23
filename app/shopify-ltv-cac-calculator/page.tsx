import { ToolLayout } from '@/components/layout/ToolLayout'
import { ToolPageIntro } from '@/components/content/ToolPageIntro'
import { ToolPageLongform } from '@/components/content/ToolPageLongform'
import { LtvCacCalculator } from '@/components/tools/LtvCacCalculator'
import { ltvCacCalculatorContent } from '@/content/tool-pages/ltv-cac-calculator'
import { generateBreadcrumbSchema, generateFAQSchema, generateSoftwareAppSchema } from '@/lib/seo/schemas'

const content = ltvCacCalculatorContent

export const metadata = {
  title: content.title,
  description: content.description,
}

export default function ShopifyLtvCacCalculatorPage() {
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
      <LtvCacCalculator />
      <div className="mt-10" />
      <ToolPageLongform content={content} />
    </ToolLayout>
  )
}


