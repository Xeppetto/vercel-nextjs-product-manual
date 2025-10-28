'use client'

import { Type } from 'lucide-react'
import { useEffect, useState, useRef } from 'react'

interface FontOption {
  value: string
  name: string
  fontFamily: string
  googleFontUrl: string
}

export function FontToggle() {
  const [selectedFont, setSelectedFont] = useState('system-default')
  const [mounted, setMounted] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const fontOptions: FontOption[] = [
    { value: 'system-default', name: 'System Default', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif', googleFontUrl: '' },
    { value: 'nanum-gothic', name: 'Nanum Gothic', fontFamily: '"Nanum Gothic Coding", monospace', googleFontUrl: 'https://fonts.googleapis.com/css2?family=Nanum+Gothic+Coding&display=swap' },
    { value: 'noto-sans-kr', name: 'Noto Sans KR', fontFamily: '"Noto Sans KR", sans-serif', googleFontUrl: 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700&display=swap' },
    { value: 'ibm-plex-sans-kr', name: 'IBM Plex Sans KR', fontFamily: '"IBM Plex Sans KR", sans-serif', googleFontUrl: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;700&display=swap' },
    { value: 'gowun-dodum', name: 'Gowun Dodum', fontFamily: '"Gowun Dodum", sans-serif', googleFontUrl: 'https://fonts.googleapis.com/css2?family=Gowun+Dodum&display=swap' },
    { value: 'gothic-a1', name: 'Gothic A1', fontFamily: '"Gothic A1", sans-serif', googleFontUrl: 'https://fonts.googleapis.com/css2?family=Gothic+A1:wght@400;700&display=swap' },
    { value: 'do-hyeon', name: 'Do Hyeon', fontFamily: '"Do Hyeon", sans-serif', googleFontUrl: 'https://fonts.googleapis.com/css2?family=Do+Hyeon&display=swap' },
    { value: 'jua', name: 'Jua', fontFamily: '"Jua", sans-serif', googleFontUrl: 'https://fonts.googleapis.com/css2?family=Jua&display=swap' },
    { value: 'stylish', name: 'Stylish', fontFamily: '"Stylish", sans-serif', googleFontUrl: 'https://fonts.googleapis.com/css2?family=Stylish&display=swap' }
  ]

  useEffect(() => {
    setMounted(true)
    // Load saved font from localStorage
    const savedFont = localStorage.getItem('selected-font')
    if (savedFont) {
      setSelectedFont(savedFont)
      applyFont(savedFont)
    }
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

  const loadGoogleFont = (fontUrl: string) => {
    // Skip loading for system default font
    if (!fontUrl) return

    // Check if font is already loaded
    const existingLink = document.querySelector(`link[href="${fontUrl}"]`)
    if (existingLink) return

    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = fontUrl
    document.head.appendChild(link)
  }

  const applyFont = (fontValue: string) => {
    const selectedOption = fontOptions.find(option => option.value === fontValue)
    if (selectedOption) {
      loadGoogleFont(selectedOption.googleFontUrl)

      // Apply font to CSS variable
      document.documentElement.style.setProperty('--selected-font-family', selectedOption.fontFamily)

      // Apply font to body and common elements
      document.body.style.fontFamily = selectedOption.fontFamily
    }
  }

  const handleFontSelect = (fontValue: string) => {
    setSelectedFont(fontValue)
    localStorage.setItem('selected-font', fontValue)
    applyFont(fontValue)
    setIsOpen(false)
  }

  if (!mounted) {
    return null
  }

  const currentFont = fontOptions.find(option => option.value === selectedFont) || fontOptions[0]

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground h-9 w-9 text-foreground"
        aria-label="Select font"
      >
        <Type className="h-4 w-4" />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
          <div className="py-2">
            {fontOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleFontSelect(option.value)}
                className={`w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-900 hover:bg-gray-100 transition-colors ${
                  selectedFont === option.value ? 'bg-gray-100 font-medium' : ''
                }`}
                style={{ fontFamily: option.fontFamily }}
              >
                <Type className="h-4 w-4" />
                <span>{option.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}