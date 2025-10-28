'use client'

import { useReactToPrint } from 'react-to-print'
import { useRef } from 'react'
import { Download } from 'lucide-react'

interface PdfExportButtonProps {
  title?: string
  contentRef: React.RefObject<HTMLElement>
}

export function PdfExportButton({ title = 'Document', contentRef }: PdfExportButtonProps) {
  const handlePrint = useReactToPrint({
    contentRef,
    documentTitle: title,
    onAfterPrint: () => {
      console.log('PDF export completed')
    },
  })

  return (
    <button
      onClick={() => handlePrint()}
      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-foreground bg-background rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
    >
      <Download className="h-4 w-4" />
      PDF
    </button>
  )
}