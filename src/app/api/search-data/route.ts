import { getAllContent, getContentBySlug } from '@/lib/markdown'
import { NextResponse } from 'next/server'

// Extract headings from markdown content with level indicators
function extractHeadingsFromMarkdown(markdownContent: string): string[] {
  const headings: string[] = []
  const lines = markdownContent.split('\n')

  for (const line of lines) {
    const trimmedLine = line.trim()
    // Match headings from # to #####
    const headingMatch = trimmedLine.match(/^(#{1,5})\s+(.+)$/)
    if (headingMatch) {
      const text = headingMatch[2].trim() // heading text only
      if (text && text.length > 0) {
        headings.push(text)
      }
    }
  }

  return headings
}

export async function GET() {
  try {
    const allContent = getAllContent()

    // Transform content for search with headings
    const searchData = await Promise.all(
      allContent.map(async (item) => {
        try {
          // Read markdown file directly to extract headings
          const fs = require('fs')
          const path = require('path')
          const matter = require('gray-matter')

          const filePath = path.join(process.cwd(), 'content', item.category, `${item.slug}.md`)
          const fileContent = fs.readFileSync(filePath, 'utf-8')
          const { content: markdownContent } = matter(fileContent)

          const headings = extractHeadingsFromMarkdown(markdownContent)

          return {
            title: item.metadata.title,
            description: item.metadata.description || '',
            category: item.category,
            href: `/${item.category}/${item.slug}`,
            headings: headings
          }
        } catch (error) {
          console.error(`Error processing ${item.slug}:`, error)
          // Return basic data if heading extraction fails
          return {
            title: item.metadata.title,
            description: item.metadata.description || '',
            category: item.category,
            href: `/${item.category}/${item.slug}`,
            headings: []
          }
        }
      })
    )


    return NextResponse.json(searchData)
  } catch (error) {
    console.error('Error generating search data:', error)
    return NextResponse.json({ error: 'Failed to generate search data' }, { status: 500 })
  }
}