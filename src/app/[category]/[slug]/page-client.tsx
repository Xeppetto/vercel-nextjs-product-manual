'use client'

import React, { useRef } from 'react'

interface PageClientProps {
  title: string
  description?: string
  content: string
  onContentRefReady: (ref: React.RefObject<HTMLDivElement>) => void
}

export function PageClient({ title, description, content, onContentRefReady }: PageClientProps) {
  const contentRef = useRef<HTMLDivElement>(null)
  
  // Pass the ref back to parent component
  React.useEffect(() => {
    onContentRefReady(contentRef)
  }, [onContentRefReady])

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2">{title}</h1>
        {description && (
          <p className="text-base text-foreground/70">{description}</p>
        )}
      </div>
      <div ref={contentRef} className="pdf-content">
        <article 
          className="prose prose-slate dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: content }} 
        />
      </div>
    </>
  )
}