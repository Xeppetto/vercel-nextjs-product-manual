'use client'

import { Moon, Sun, Newspaper, Scroll, Leaf, Flower, CloudSun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState, useRef } from 'react'

interface ThemeOption {
  value: string
  name: string
  icon: React.ReactNode
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const themeOptions: ThemeOption[] = [
    { value: 'light', name: 'Light', icon: <Sun className="h-4 w-4" /> },
    { value: 'dark', name: 'Dark', icon: <Moon className="h-4 w-4" /> },
    { value: 'newspaper', name: 'Newspaper', icon: <Newspaper className="h-4 w-4" /> },
    { value: 'scroll', name: 'Parchment', icon: <Scroll className="h-4 w-4" /> },
    { value: 'leaf', name: 'Grass', icon: <Leaf className="h-4 w-4" /> },
    { value: 'pink', name: 'Cherry Blossom', icon: <Flower className="h-4 w-4" /> },
    { value: 'bluesky', name: 'Blue Sky', icon: <CloudSun className="h-4 w-4" /> },
  ]

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  if (!mounted) {
    return null
  }

  const currentTheme = themeOptions.find(option => option.value === theme) || themeOptions[0]

  const handleThemeSelect = (themeValue: string) => {
    setTheme(themeValue)
    setIsOpen(false)
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground h-9 w-9 text-foreground"
        aria-label="Select theme"
      >
        {currentTheme.icon}
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
          <div className="py-2">
            {themeOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleThemeSelect(option.value)}
                className={`w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-900 hover:bg-gray-100 transition-colors ${
                  theme === option.value ? 'bg-gray-100 font-medium' : ''
                }`}
              >
                {option.icon}
                <span>{option.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}