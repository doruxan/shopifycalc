import { ReactNode } from 'react'

export interface AlertProps {
  type?: 'info' | 'success' | 'warning' | 'error'
  title?: string
  children: ReactNode
  className?: string
}

export function Alert({ type = 'info', title, children, className = '' }: AlertProps) {
  const typeStyles = {
    info: {
      container: 'bg-primary-50 border-primary-200 text-primary-800',
      title: 'text-primary-900'
    },
    success: {
      container: 'bg-success-50 border-success-200 text-success-800',
      title: 'text-success-900'
    },
    warning: {
      container: 'bg-warning-50 border-warning-200 text-warning-800',
      title: 'text-warning-900'
    },
    error: {
      container: 'bg-error-50 border-error-200 text-error-800',
      title: 'text-error-900'
    }
  }
  
  const styles = typeStyles[type]
  
  return (
    <div className={`border rounded-md p-4 ${styles.container} ${className}`}>
      {title && (
        <h4 className={`font-semibold mb-1 ${styles.title}`}>{title}</h4>
      )}
      <div className="text-sm">{children}</div>
    </div>
  )
}


