'use client'

import { Search as SearchIcon, FileText } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useTheme } from 'next-themes'

interface SearchResult {
  title: string
  description?: string
  category: string
  href: string
  headings?: string[]
}

export function Search() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [allContent, setAllContent] = useState<SearchResult[]>([])
  const [mounted, setMounted] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()
  const { theme } = useTheme()

  // Hydration 이슈 해결을 위한 마운트 체크
  useEffect(() => {
    setMounted(true)
  }, [])

  // 테마별 검색 팝업 배경색 설정 (50% 투명도)
  const getPopupBackgroundColor = () => {
    switch (theme) {
      case 'light': return 'rgba(250, 250, 250, 0.5)'
      case 'dark': return 'rgba(66, 66, 66, 0.5)'
      case 'newspaper': return '#FCFFF0'
      case 'scroll': return 'rgba(226, 227, 186, 0.5)'
      case 'leaf': return 'rgba(186, 227, 192, 0.5)'
      case 'pink': return 'rgba(226, 186, 227, 0.5)'
      case 'bluesky': return 'rgba(220, 237, 250, 0.5)'
      default: return 'rgba(250, 250, 250, 0.5)'
    }
  }

  // 테마별 input 배경색 설정
  const getInputBackgroundColor = () => {
    switch (theme) {
      case 'light': return 'rgba(255, 255, 255, 0.8)' // 흰색 유지
      case 'dark': return 'rgba(66, 66, 66, 0.8)'
      case 'newspaper': return '#FCFFF0'
      case 'scroll': return 'rgba(240, 241, 200, 0.8)' // 연한 베이지
      case 'leaf': return 'rgba(200, 240, 205, 0.8)' // 연한 녹색
      case 'pink': return 'rgba(240, 200, 241, 0.8)' // 연한 분홍
      case 'bluesky': return 'rgba(235, 245, 255, 0.8)' // 연한 파랑
      default: return 'rgba(255, 255, 255, 0.8)'
    }
  }

  // 테마별 텍스트 색상 설정
  const getTextColor = () => {
    return 'var(--foreground)'
  }

  // 테마별 호버 색상 설정
  const getHoverColor = () => {
    switch (theme) {
      case 'dark': return 'rgba(255, 255, 255, 0.1)'
      case 'newspaper': return '#E9EDD8'
      default: return 'rgba(0, 0, 0, 0.1)'
    }
  }

  // Load all content for searching
  useEffect(() => {
    const loadContent = async () => {
      try {
        // Fetch search data from API route
        const response = await fetch('/api/search-data')
        if (response.ok) {
          const content = await response.json()
          setAllContent(content)
        } else {
          // Fallback to placeholder data if API fails
          const content: SearchResult[] = [
            {
              title: "Introduction",
              description: "시작하기 가이드",
              category: "getting-started",
              href: "/getting-started/introduction"
            },
            {
              title: "Installation",
              description: "설치 방법",
              category: "getting-started",
              href: "/getting-started/installation"
            },
            {
              title: "Dashboard",
              description: "대시보드 사용법",
              category: "features",
              href: "/features/dashboard"
            },
            {
              title: "Advanced Settings",
              description: "고급 설정 옵션",
              category: "features",
              href: "/features/advanced-settings"
            }
          ]
          setAllContent(content)
        }
      } catch (error) {
        console.error('Failed to load search content:', error)
      }
    }

    loadContent()
  }, [])

  // Handle search
  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([])
      setIsOpen(false)
      return
    }

    const lowerQuery = query.toLowerCase()
    const searchResults = allContent.filter(item => {
      // Search in title
      if (item.title.toLowerCase().includes(lowerQuery)) {
        return true
      }

      // Search in description
      if (item.description && item.description.toLowerCase().includes(lowerQuery)) {
        return true
      }

      // Search in headings
      if (item.headings && item.headings.some(heading =>
        heading.toLowerCase().includes(lowerQuery)
      )) {
        return true
      }

      return false
    }).slice(0, 8) // Limit to 8 results

    setResults(searchResults)
    setIsOpen(searchResults.length > 0)
  }, [query, allContent])

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleResultClick = (href: string) => {
    router.push(href)
    setIsOpen(false)
    setQuery('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setIsOpen(false)
      inputRef.current?.blur()
    }
  }

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'getting-started': return 'Getting Started'
      case 'features': return 'Features'
      case 'about': return 'About'
      default: return category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ')
    }
  }

  return (
    <div className="relative hidden md:block" ref={searchRef}>
      <div className="relative w-[150px]">
        <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-foreground/50" />
        <input
          ref={inputRef}
          type="text"
          placeholder="검색"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full pl-9 pr-3 py-1.5 text-sm border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
          style={{
            backgroundColor: mounted ? getInputBackgroundColor() : 'rgba(255, 255, 255, 0.8)'
          }}
        />
      </div>

      {isOpen && results.length > 0 && (
        <div
          className="absolute top-full left-0 mt-1 w-80 border-2 border-green-500 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto"
          style={{
            backgroundColor: mounted ? getPopupBackgroundColor() : 'rgba(250, 250, 250, 0.5)'
          }}
        >
          <div className="py-2">
            {results.map((result, index) => (
              <button
                key={`${result.href}-${index}`}
                onClick={() => handleResultClick(result.href)}
                className="w-full flex items-start gap-3 px-4 py-3 text-left transition-colors group"
                style={{
                  backgroundColor: 'transparent'
                }}
                onMouseEnter={(e) => {
                  if (mounted) {
                    e.currentTarget.style.backgroundColor = getHoverColor()
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent'
                }}
              >
                <FileText className="h-4 w-4 text-gray-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div
                    className="font-medium text-sm"
                    style={{ color: getTextColor() }}
                  >
                    {result.title}
                  </div>
                  {result.description && (
                    <div
                      className="text-xs mt-1 line-clamp-2"
                      style={{ color: getTextColor() }}
                    >
                      {result.description}
                    </div>
                  )}
                  <div className="text-xs text-gray-400 mt-1">
                    {getCategoryName(result.category)}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}