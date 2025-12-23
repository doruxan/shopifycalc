import Link from 'next/link'
import { SchemaScript } from '@/components/seo/SchemaScript'

export function ToolLayout({
  breadcrumbs,
  schemas,
  children,
}: {
  breadcrumbs: Array<{ name: string; url: string }>
  schemas?: unknown[]
  children: React.ReactNode
}) {
  return (
    <div className="bg-white">
      <SchemaScript schemas={schemas ?? []} />
      <div className="max-w-6xl mx-auto px-4 pt-6">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-600">
          <ol className="flex flex-wrap gap-2">
            {breadcrumbs.map((b, idx) => (
              <li key={b.url} className="flex items-center gap-2">
                <Link className="hover:text-primary-700 hover:underline" href={b.url}>
                  {b.name}
                </Link>
                {idx < breadcrumbs.length - 1 ? <span aria-hidden="true">/</span> : null}
              </li>
            ))}
          </ol>
        </nav>
      </div>
      {children}
    </div>
  )
}



