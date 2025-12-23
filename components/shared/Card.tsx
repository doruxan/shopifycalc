import { ReactNode } from 'react'

export interface CardProps {
  children: ReactNode
  title?: string
  description?: string
  footer?: ReactNode
  className?: string
  id?: string
}

export function Card({ children, title, description, footer, className = '', id }: CardProps) {
  return (
    <div id={id} className={`bg-white border border-gray-200 rounded-lg overflow-hidden ${className}`}>
      {(title || description) && (
        <div className="px-6 py-4 border-b border-gray-200">
          {title && <h3 className="text-lg font-semibold text-gray-900">{title}</h3>}
          {description && <p className="mt-1 text-sm text-gray-600">{description}</p>}
        </div>
      )}
      <div className="px-6 py-4">{children}</div>
      {footer && (
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          {footer}
        </div>
      )}
    </div>
  )
}


