'use client'

import { BookOpen } from 'lucide-react'
import { useState, useEffect } from 'react'

interface TocToggleProps {
  onToggle: (isVisible: boolean) => void
}

export function TocToggle({ onToggle }: TocToggleProps) {
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('toc-visible')
      return saved !== null ? JSON.parse(saved) : true
    }
    return true
  })
  const [mounted, setMounted] = useState(false)

  // 컴포넌트 마운트 확인
  useEffect(() => {
    setMounted(true)
  }, [])

  // 상태 변경시 localStorage에 저장 및 부모 컴포넌트에 알림
  useEffect(() => {
    if (mounted) {
      localStorage.setItem('toc-visible', JSON.stringify(isVisible))
      onToggle(isVisible)
    }
  }, [isVisible, onToggle, mounted])

  const handleToggle = () => {
    setIsVisible(!isVisible)
  }

  // 마운트되지 않았을 때는 현재 상태값으로 렌더링 (SSR 이슈 방지)
  if (!mounted) {
    return (
      <div className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-foreground bg-background rounded-md hover:bg-accent hover:text-accent-foreground transition-colors">
        <BookOpen className="h-4 w-4" />
        <button
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 ${
            isVisible ? 'bg-green-500' : 'bg-gray-300'
          }`}
          aria-label="Toggle table of contents"
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              isVisible ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
    )
  }

  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-foreground bg-background rounded-md hover:bg-accent hover:text-accent-foreground transition-colors">
      <BookOpen className="h-4 w-4" />
      <button
        onClick={handleToggle}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 ${
          isVisible ? 'bg-green-500' : 'bg-gray-300'
        }`}
        aria-label="Toggle table of contents"
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            isVisible ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  )
}