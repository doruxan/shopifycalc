import Link from 'next/link'
import { BLOG_POSTS } from '@/content/blog/posts'

export const metadata = {
  title: 'Guides',
  description: 'Practical Shopify operator guides for profit, fees, pricing, and growth.',
}

export default function BlogIndexPage() {
  const posts = [...BLOG_POSTS].sort((a, b) => b.datePublished.localeCompare(a.datePublished))
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Guides</h1>
      <p className="mt-4 text-lg text-gray-700 max-w-2xl">
        Long-form, practical explanations you can use to make pricing and growth decisions.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {posts.map((p) => (
          <article key={p.slug} className="rounded-lg border border-gray-200 bg-white p-6">
            <p className="text-xs text-gray-500">{p.datePublished}</p>
            <h2 className="mt-2 text-xl font-semibold text-gray-900">
              <Link className="hover:text-primary-700" href={`/blog/${p.slug}/`}>
                {p.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm text-gray-700">{p.description}</p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <Link className="font-medium text-primary-700 hover:underline" href={`/blog/${p.slug}/`}>
                Read guide
              </Link>
              {p.relatedToolHref && (
                <Link className="font-medium text-gray-700 hover:text-primary-700 hover:underline" href={p.relatedToolHref}>
                  Related tool
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}



