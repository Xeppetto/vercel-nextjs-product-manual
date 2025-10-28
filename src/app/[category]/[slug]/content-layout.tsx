'use client'

import { useState, useRef, useCallback } from 'react'
import { Header } from '@/components/header'
import { Sidebar } from '@/components/sidebar'
import { TableOfContents } from '@/components/toc'
import { Footer } from '@/components/footer'
import { PageClient } from './page-client'

interface ContentLayoutProps {
  title: string
  description?: string
  content: string
  rawContent: string
  sidebarItems: Array<{
    title: string
    items: Array<{
      title: string
      href: string
    }>
  }>
}

export function ContentLayout({
  title,
  description,
  content,
  rawContent,
  sidebarItems
}: ContentLayoutProps) {
  const [contentRef, setContentRef] = useState<React.RefObject<HTMLDivElement> | null>(null)
  const [isTocVisible, setIsTocVisible] = useState(true)

  const handleContentRefReady = (ref: React.RefObject<HTMLDivElement>) => {
    setContentRef(ref)
  }

  const handleTocToggle = useCallback((isVisible: boolean) => {
    setIsTocVisible(isVisible)
  }, [])

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header
        showTocToggle={true}
        onTocToggle={handleTocToggle}
        showPdfButton={true}
        pdfButtonProps={contentRef ? {
          title,
          contentRef
        } : undefined}
      />
      <div className="flex flex-1">
        <Sidebar items={sidebarItems} />
        <main className={`${isTocVisible ? 'flex-1' : 'w-full'} px-8 py-6`}>
          <div className="w-full">
            <PageClient
              title={title}
              description={description}
              content={content}
              onContentRefReady={handleContentRefReady}
            />
          </div>
        </main>
        {isTocVisible && <TableOfContents content={rawContent} />}
      </div>
      <Footer />
    </div>
  )
}