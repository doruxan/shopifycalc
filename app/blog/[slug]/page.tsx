import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SchemaScript } from '@/components/seo/SchemaScript'
import { BLOG_POSTS, getBlogPostBySlug } from '@/content/blog/posts'

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getBlogPostBySlug(params.slug)
  if (!post) return {}

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}/`,
      type: 'article',
    },
  }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPostBySlug(params.slug)
  if (!post) notFound()

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://shopifytoolshub.com'
  const url = `${siteUrl}/blog/${post.slug}/`

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.datePublished,
    ...(post.dateModified ? { dateModified: post.dateModified } : {}),
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
  }

  return (
    <div className="bg-gray-50 py-12">
      <SchemaScript schemas={[blogSchema]} />
      <div className="max-w-3xl mx-auto px-4">
        <article className="bg-white border border-gray-200 rounded-lg p-8">
          <p className="text-sm text-gray-500 mb-3">{post.datePublished}</p>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>
          <p className="text-lg text-gray-700 mb-8">{post.description}</p>

          <div className="prose prose-lg max-w-none">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </section>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-gray-200 flex flex-wrap gap-4">
            <Link href="/blog/" className="text-primary-700 font-medium hover:underline">
              Back to guides
            </Link>
            {post.relatedToolHref && (
              <Link href={post.relatedToolHref} className="text-gray-700 font-medium hover:text-primary-700 hover:underline">
                Go to related tool
              </Link>
            )}
          </div>
        </article>
      </div>
    </div>
  )
}



