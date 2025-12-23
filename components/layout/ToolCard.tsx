import Link from 'next/link'
import { Badge } from '../shared/Badge'

export interface ToolCardProps {
  title: string
  description: string
  href: string
  category: 'calculator' | 'generator' | 'utility'
  icon?: string
  isNew?: boolean
}

const CATEGORY_COLORS = {
  calculator: 'bg-primary-50 text-primary-700 border-primary-200',
  generator: 'bg-success-50 text-success-700 border-success-200',
  utility: 'bg-warning-50 text-warning-700 border-warning-200'
}

const CATEGORY_LABELS = {
  calculator: 'Calculator',
  generator: 'Generator',
  utility: 'Utility'
}

export function ToolCard({ title, description, href, category, icon, isNew }: ToolCardProps) {
  return (
    <Link
      href={href}
      className="group block p-6 border border-gray-200 rounded-lg hover:border-primary-500 hover:shadow-md transition-all"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          {icon && <span className="text-2xl">{icon}</span>}
          <Badge variant={category === 'calculator' ? 'info' : category === 'generator' ? 'success' : 'warning'}>
            {CATEGORY_LABELS[category]}
          </Badge>
        </div>
        {isNew && <Badge variant="error">New</Badge>}
      </div>
      
      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-700 transition-colors">
        {title}
      </h3>
      
      <p className="mt-2 text-sm text-gray-600 line-clamp-2">
        {description}
      </p>
      
      <div className="mt-4 flex items-center text-sm text-primary-600 font-medium">
        Use tool
        <svg className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  )
}


