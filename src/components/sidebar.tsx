'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { useState, useEffect } from 'react'

interface SidebarItem {
  title: string
  href?: string
  items?: SidebarItem[]
}

interface SidebarProps {
  items: SidebarItem[]
}

export function Sidebar({ items }: SidebarProps) {
  const pathname = usePathname()

  // Initialize with sections that contain active items only
  const getInitialOpenSections = () => {
    const openSections: string[] = []
    items.forEach(item => {
      if (item.items) {
        const hasActiveChild = item.items.some(subItem => pathname === subItem.href)
        if (hasActiveChild) {
          openSections.push(item.title)
        }
      }
    })
    // Only return sections that have active children - don't open all by default
    return openSections
  }

  const [openSections, setOpenSections] = useState<string[]>(getInitialOpenSections())

  // Update open sections when pathname changes
  useEffect(() => {
    items.forEach(item => {
      if (item.items) {
        const hasActiveChild = item.items.some(subItem => pathname === subItem.href)
        if (hasActiveChild && !openSections.includes(item.title)) {
          setOpenSections(prev => [...prev, item.title])
        }
      }
    })
  }, [pathname, items, openSections])

  const toggleSection = (title: string) => {
    setOpenSections(prev =>
      prev.includes(title)
        ? prev.filter(item => item !== title)
        : [...prev, title]
    )
  }

  const renderItem = (item: SidebarItem, level = 0) => {
    const hasChildren = item.items && item.items.length > 0
    const isOpen = openSections.includes(item.title)
    const isActive = pathname === item.href
    const hasActiveChild = hasChildren && item.items?.some(subItem => pathname === subItem.href)

    if (hasChildren) {
      return (
        <div key={item.title} className="mb-2">
          <button
            onClick={() => toggleSection(item.title)}
            className={`flex w-full items-center justify-between px-2 py-1 text-xs rounded-md transition-colors ${
              hasActiveChild 
                ? 'text-green-600 dark:text-green-400 font-bold' 
                : 'text-foreground hover:bg-accent hover:text-accent-foreground font-medium'
            }`}
          >
            <span>{item.title}</span>
            {isOpen ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </button>
          {isOpen && item.items && (
            <div className="ml-4 mt-1 space-y-1">
              {item.items.map(subItem => renderItem(subItem, level + 1))}
            </div>
          )}
        </div>
      )
    }

    return (
      <Link
        key={item.href}
        href={item.href || '#'}
        className={`block px-3 py-2 text-xs rounded-md transition-colors ${
          isActive
            ? 'bg-green-500 text-white dark:bg-green-600 dark:text-white font-medium'
            : 'text-foreground/80 hover:text-foreground hover:bg-accent/80 hover:shadow-sm'
        }`}
      >
        {item.title}
      </Link>
    )
  }

  return (
    <div className="w-60 shrink-0">
      <div className="fixed top-14 left-0 h-[calc(100vh-3.5rem-var(--color-footer-height))] overflow-y-auto py-6 px-4 w-60 bg-background">
        <nav className="space-y-2">
          {items.map(item => renderItem(item))}
        </nav>
      </div>
    </div>
  )
}