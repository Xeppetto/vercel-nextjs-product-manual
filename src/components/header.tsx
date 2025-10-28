import { ThemeToggle } from '@/components/theme-toggle'
import { FontToggle } from '@/components/font-toggle'
import { PdfExportButton } from '@/components/pdf-export-button'
import { TocToggle } from '@/components/toc-toggle'
import { Search } from '@/components/search'
import { config } from '../../config'

interface HeaderProps {
  showPdfButton?: boolean
  pdfButtonProps?: {
    title: string
    contentRef: React.RefObject<HTMLElement>
  }
  showTocToggle?: boolean
  onTocToggle?: (isVisible: boolean) => void
}

export function Header({ showPdfButton = false, pdfButtonProps, showTocToggle = false, onTocToggle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="flex h-14 items-center px-4">
        <div className="mr-4 ml-6 hidden md:flex">
          <a className="mr-6 flex items-center space-x-2" href="/">
            <span className="hidden font-bold sm:inline-block">
              {config.siteTitle}
            </span>
          </a>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <Search />
          </div>
          <nav className="flex items-center gap-2">
            {showTocToggle && onTocToggle && (
              <TocToggle onToggle={onTocToggle} />
            )}
            {showPdfButton && pdfButtonProps && (
              <PdfExportButton
                title={pdfButtonProps.title}
                contentRef={pdfButtonProps.contentRef}
              />
            )}
            <ThemeToggle />
            <FontToggle />
          </nav>
        </div>
      </div>
    </header>
  )
}