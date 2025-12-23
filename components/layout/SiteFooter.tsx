import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 py-10 grid gap-6 md:grid-cols-3">
        <div>
          <p className="font-semibold text-gray-900">Shopify Tools Hub</p>
          <p className="text-sm text-gray-600 mt-2">
            Practical calculators and guides for Shopify operators.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-gray-900">Explore</p>
          <ul className="mt-2 grid gap-1">
            <li>
              <Link className="text-gray-700 hover:text-primary-700" href="/shopify-tools/">
                Tools
              </Link>
            </li>
            <li>
              <Link className="text-gray-700 hover:text-primary-700" href="/blog/">
                Guides
              </Link>
            </li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-gray-900">Legal</p>
          <ul className="mt-2 grid gap-1">
            <li>
              <Link className="text-gray-700 hover:text-primary-700" href="/privacy-policy/">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link className="text-gray-700 hover:text-primary-700" href="/terms/">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 pb-8 text-xs text-gray-500">
        © {new Date().getFullYear()} Shopify Tools Hub
      </div>
    </footer>
  )
}



