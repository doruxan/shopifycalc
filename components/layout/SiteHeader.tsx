import Link from 'next/link'

const NAV = [
  { href: '/shopify-tools/', label: 'Tools' },
  { href: '/blog/', label: 'Guides' },
  { href: '/about/', label: 'About' },
]

export function SiteHeader() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-6">
        <Link href="/" className="font-semibold text-gray-900">
          Shopify Tools Hub
        </Link>
        <nav className="flex items-center gap-4">
          {NAV.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className="text-sm font-medium text-gray-700 hover:text-primary-700"
            >
              {i.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}



