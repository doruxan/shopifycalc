import type { ToolPageContent } from '@/content/tool-pages/types'

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>, siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((i, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: i.name,
      item: `${siteUrl}${i.url}`,
    })),
  }
}

export function generateFAQSchema(faqs: ToolPageContent['faqs']) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  }
}

export function generateSoftwareAppSchema(content: ToolPageContent, siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: content.title,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: content.description,
    url: `${siteUrl}${content.href}`,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  }
}



