import type { MetadataRoute } from 'next'
import { BLOG_POSTS } from '@/content/blog/posts'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://shopifytoolshub.com'
  const lastModified = new Date()

  const tools = [
    '/shopify-profit-calculator/',
    '/shopify-invoice-generator/',
    '/shopify-fees-calculator/',
    '/shopify-speed-checklist/',
    '/shopify-bundle-pricing-calculator/',
    '/shopify-break-even-roas-calculator/',
    '/shopify-ltv-cac-calculator/',
    '/shopify-return-refund-impact-calculator/',
  ]

  const hub = ['/shopify-tools/', '/blog/']
  const staticPages = ['/', '/privacy-policy/', '/terms/', '/about/']
  const blogPosts = BLOG_POSTS.map((p) => `/blog/${p.slug}/`)

  return [
    ...staticPages.map((p) => ({
      url: `${siteUrl}${p === '/' ? '' : p}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: p === '/' ? 1.0 : 0.5,
    })),
    ...hub.map((p) => ({
      url: `${siteUrl}${p}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
    ...tools.map((p) => ({
      url: `${siteUrl}${p}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
    ...blogPosts.map((p) => ({
      url: `${siteUrl}${p}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}


