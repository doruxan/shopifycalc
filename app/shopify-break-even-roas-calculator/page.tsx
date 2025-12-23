import { ToolLayout } from '@/components/layout/ToolLayout'
import { ToolPageIntro } from '@/components/content/ToolPageIntro'
import { ToolPageLongform } from '@/components/content/ToolPageLongform'
import { RoasCalculator } from '@/components/tools/RoasCalculator'
import { breakEvenRoasCalculatorContent } from '@/content/tool-pages/break-even-roas-calculator'
import { generateBreadcrumbSchema, generateFAQSchema, generateSoftwareAppSchema } from '@/lib/seo/schemas'

const content = breakEvenRoasCalculatorContent

export const metadata = {
  title: content.title,
  description: content.description,
}

export default function ShopifyBreakEvenRoasCalculatorPage() {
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
      <RoasCalculator />
      <div className="mt-10" />
      <ToolPageLongform content={content} />
    </ToolLayout>
  )
}


