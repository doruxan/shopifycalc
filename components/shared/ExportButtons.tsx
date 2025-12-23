'use client'

import { Button } from './Button'

export interface ExportButtonsProps {
  onExportCSV?: () => void
  onExportJSON?: () => void
  onPrint?: () => void
  className?: string
}

export function ExportButtons({ onExportCSV, onExportJSON, onPrint, className = '' }: ExportButtonsProps) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {onExportCSV && (
        <Button variant="secondary" size="sm" onClick={onExportCSV}>
          Export CSV
        </Button>
      )}
      {onExportJSON && (
        <Button variant="secondary" size="sm" onClick={onExportJSON}>
          Export JSON
        </Button>
      )}
      {onPrint && (
        <Button variant="secondary" size="sm" onClick={onPrint}>
          Print / PDF
        </Button>
      )}
    </div>
  )
}


