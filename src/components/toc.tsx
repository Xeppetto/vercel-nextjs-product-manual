'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'

interface TocItem {
  id: string
  title: string
  level: number
}

interface TocProps {
  content: string
}

export function TableOfContents({ content }: TocProps) {
  const [toc, setToc] = useState<TocItem[]>([])
  const [activeId, setActiveId] = useState<string>('')
  const { theme } = useTheme()

  // 테마별 배경색 설정
  const getBackgroundColor = () => {
    switch (theme) {
      case 'light': return 'rgba(250, 250, 250, 0.85)'
      case 'dark': return 'rgba(66, 66, 66, 0.85)'
      case 'newspaper': return 'rgba(161, 161, 161, 0.85)'
      case 'scroll': return 'rgba(226, 227, 186, 0.85)'
      case 'leaf': return 'rgba(186, 227, 192, 0.85)'
      case 'pink': return 'rgba(226, 186, 227, 0.85)'
      case 'bluesky': return 'rgba(255, 255, 255, 0.85)'
      default: return 'rgba(250, 250, 250, 0.85)'
    }
  }

  // 테마별 텍스트 색상 설정
  const getTextColor = () => {
    switch (theme) {
      case 'dark': return '#ffffff'
      case 'newspaper': return '#ffffff'
      default: return '#000000'
    }
  }

  // 테마별 선택된 항목 배경색 설정
  const getSelectedBackgroundColor = () => {
    return theme === 'bluesky' ? '#DCEDFA' : '#ffffff'
  }

  useEffect(() => {
    // DOM에서 실제 heading 요소들을 찾기
    const findHeadingsInDOM = () => {
      const headings: TocItem[] = []
      const headingElements = document.querySelectorAll('h1, h2, h3, h4, h5, h6')
      
      headingElements.forEach((element) => {
        const level = parseInt(element.tagName.charAt(1))
        const title = element.textContent || ''
        let id = element.id
        
        // id가 없으면 생성
        if (!id) {
          id = title
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, '')
            .replace(/\s+/g, '-')
          element.id = id
        }
        
        if (title.trim()) {
          // DOM 요소의 실제 ID는 유지하고, React 키만 고유하게 생성
          headings.push({ id, title: title.trim(), level })
        }
      })
      
      return headings
    }

    // DOM이 로드된 후 heading 찾기
    const timer = setTimeout(() => {
      const headings = findHeadingsInDOM()
      setToc(headings)
    }, 100)

    return () => clearTimeout(timer)
  }, [content])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      {
        rootMargin: '-80px 0% -80% 0%',
        threshold: 0.1,
      }
    )

    toc.forEach((item) => {
      const element = document.getElementById(item.id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [toc])

  if (toc.length === 0) {
    return null
  }

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const headerHeight = 80 // header 높이에 맞게 조정
      const elementPosition = element.offsetTop - headerHeight
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <div className="w-64 shrink-0">
      <div
        className="fixed top-20 right-4 w-60 backdrop-blur-sm rounded-lg shadow-md z-10 h-[calc(100vh-5rem)]"
        style={{ backgroundColor: getBackgroundColor() }}
      >
        <div className="overflow-y-auto max-h-[calc(100vh-5rem)] px-4 py-4">
          <nav className="space-y-1">
            {toc.map((item, index) => (
              <button
                key={`${item.id}-${index}`}
                onClick={() => scrollToHeading(item.id)}
                className="block w-full text-left text-xs py-1 px-2 rounded transition-colors font-medium"
                style={{
                  paddingLeft: `${(item.level - 1) * 12 + 8}px`,
                  color: getTextColor()
                }}
              >
                {item.title}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </div>
  )
}