export interface ResultItem {
  label: string
  value: string | number
  isHighlight?: boolean
  helpText?: string
}

export interface ResultsPanelProps {
  title?: string
  results: ResultItem[]
  className?: string
}

export function ResultsPanel({ title, results, className = '' }: ResultsPanelProps) {
  return (
    <div className={`bg-gray-50 border border-gray-200 rounded-lg p-6 ${className}`}>
      {title && <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>}
      <div className="space-y-3">
        {results.map((item, idx) => (
          <div
            key={idx}
            className={`flex justify-between items-baseline ${
              item.isHighlight ? 'pb-3 border-b-2 border-primary-500' : ''
            }`}
          >
            <div className="flex flex-col">
              <span className={`text-sm ${item.isHighlight ? 'font-semibold' : 'font-medium'} text-gray-700`}>
                {item.label}
              </span>
              {item.helpText && <span className="text-xs text-gray-500 mt-0.5">{item.helpText}</span>}
            </div>
            <span
              className={`${
                item.isHighlight ? 'text-2xl font-bold text-primary-700' : 'text-lg font-semibold text-gray-900'
              }`}
            >
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}


